from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from youtube_transcript_api import YouTubeTranscriptApi
from langchain_chroma import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
import os

app = FastAPI()

# Input model
class VideoIDRequest(BaseModel): 
    video_id: str

# Directory to store Chroma DB
PERSIST_DIR = "ChromaDB"

# Embedding model
embeddings = HuggingFaceEmbeddings()

# Text splitter
splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)

@app.post("/create_embedding")
def create_embedding(req: VideoIDRequest):
    video_id = req.video_id
    print(video_id)
    
    # Step 1: Fetch transcript
    try:
        print("request aayi bhai  .....")
        api_fetcher = YouTubeTranscriptApi()
        transcript = api_fetcher.fetch(video_id)
        transcript = transcript.snippets
        final_transcript_list = [i.text for i in transcript]
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error fetching transcript: {str(e)}")

    # Step 2: Combine transcript into single text
    final_transcript = " ".join(final_transcript_list)

    # Step 3: Split transcript into chunks
    metadata = {"video_id": video_id}
    chunks = splitter.create_documents([final_transcript], metadatas=[metadata])

    if not chunks:
        raise HTTPException(status_code=400, detail="Transcript chunks could not be created")

    # Step 4: Create Chroma collection for this video_id
    vector_store = Chroma(
        collection_name=video_id,
        embedding_function=embeddings,
        persist_directory=PERSIST_DIR,
    )


    # Step 5: Add documents to collection
    vector_store.add_documents(chunks)

    return {"collection_name": vector_store._collection_name, "status": "success"} 




# Input model
class QuestionRequest(BaseModel):
    collection_name: str
    question: str

@app.post("/ask_question")
def ask_question(req: QuestionRequest):
    collection_name = req.collection_name
    question = req.question

    try:
        # Step 1: Load the collection
        vector_store = Chroma(
            embedding_function=embeddings,
            persist_directory=PERSIST_DIR,
            collection_name=collection_name
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Collection '{collection_name}' not found: {str(e)}")

    # Step 2: Create a retriever
    retriever = vector_store.as_retriever(
        search_type="similarity",
        search_kwargs={"k": 5}  # top 5 results
    )

    # Step 3: Retrieve similar documents
    context_docs = retriever.invoke(question)
    if not context_docs:
        return {"question": question, "results": []}

    results = [{"text": doc.page_content, "metadata": doc.metadata} for doc in context_docs]

    return {"question": question, "results": results}


# deleting the collection

def delete_collection(collection_name: str):
    try:
        # Load Chroma collection
        vector_store = Chroma(
            persist_directory=PERSIST_DIR,
            collection_name=collection_name
        )
        # Delete all documents in the collection
        vector_store.delete_collection()
        return {"detail": f"Collection '{collection_name}' deleted successfully."}
    except Exception as e:
        return {"detail": f"Collection '{collection_name}' not found or could not be deleted: {str(e)}"}

class CollectionDeleteRequest(BaseModel):
    collection_name: str

@app.delete("/delete_collection")
def delete_collection_api(request: CollectionDeleteRequest): 
    print("request aayi bhai......")
    result = delete_collection(request.collection_name)
    return result


@app.get("/all_collections")
def get_all_collections():
    try:
        if not os.path.exists(PERSIST_DIR):
            return {"collections": []}

        # Chroma me har collection ek folder ke roop me stored hoti hai
        collections = [
            name for name in os.listdir(PERSIST_DIR)
            if os.path.isdir(os.path.join(PERSIST_DIR, name))
        ]

        return {"collections": collections}
    except Exception as e:
        return {"detail": f"Error fetching collections: {str(e)}"}


print(Chroma)