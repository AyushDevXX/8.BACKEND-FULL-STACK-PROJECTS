from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from youtube_transcript_api import YouTubeTranscriptApi
from chromadb import Client
from chromadb.config import Settings
from chromadb.utils import embedding_functions
from chromadb import PersistentClient
from langchain_text_splitters import RecursiveCharacterTextSplitter
from uuid import uuid4

import os
import shutil

from dotenv import load_dotenv
load_dotenv()

app = FastAPI()


# Models
class VideoIDRequest(BaseModel):
    video_id: str


class QuestionRequest(BaseModel):
    collection_name: str
    question: str


class CollectionDeleteRequest(BaseModel):
    collection_name: str


# Directory to persist Chroma DB
PERSIST_DIR = "ChromaDB"

# Initialize Chroma client with new Settings
# chroma_client = Client(Settings(
#     persist_directory=PERSIST_DIR,
#     chroma_db_impl="duckdb+parquet",
#     anonymized_telemetry=False
# ))
chroma_client = PersistentClient(path=PERSIST_DIR)


# Embedding function (HuggingFace)
embedding_fn = embedding_functions.HuggingFaceEmbeddingFunction(
    model_name="sentence-transformers/all-MiniLM-L6-v2", 
    api_key=os.getenv("HF_KEY")
)


# Text splitter
splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)


# ---------------- Create Embedding ----------------
@app.post("/create_embedding")
def create_embedding(req: VideoIDRequest):
    try:
        video_id = req.video_id

        # Fetch transcript
        # Step 1: Fetch transcript
        try:
            print("request aayi bhai  .....")
            api_fetcher = YouTubeTranscriptApi()
            transcript = api_fetcher.fetch(video_id)
            transcript = transcript.snippets
            final_transcript_list = [i.text for i in transcript]
        except Exception as e:
            raise HTTPException(
                status_code=400, detail=f"Error fetching transcript: {str(e)}"
            )

        # Step 2: Combine transcript into single text
        final_transcript = " ".join(final_transcript_list)

        # Split transcript into chunks
        chunks = splitter.create_documents(
            [final_transcript], metadatas=[{"video_id": video_id}]
        )
        if not chunks:
            raise HTTPException(
                status_code=400, detail="Transcript chunks could not be created"
            )

        # Check if collection exists, else create
        if video_id in [c.name for c in chroma_client.list_collections()]:
            collection = chroma_client.get_collection(name=video_id)
        else:
            collection = chroma_client.create_collection(
                name=video_id, embedding_function=embedding_fn
            )

        ids = [uuid4() for _ in chunks]
        # Add documents to collection
        collection.add(
            ids=ids,
            documents=[doc.page_content for doc in chunks],
            metadatas=[doc.metadata for doc in chunks],
        )

        return {"collection_name": video_id, "status": "success"}
    except Exception as e:
        return JSONResponse(
            content={"message": str(e)}, status_code=500
        )


# ---------------- Ask Question ----------------
@app.post("/ask_question")
def ask_question(req: QuestionRequest):
    collection_name = req.collection_name
    question = req.question

    try:
        collection = chroma_client.get_collection(name=collection_name)
    except Exception as e:
        raise HTTPException(
            status_code=400, detail=f"Collection '{collection_name}' not found"
        )

    # Retrieve top 5 similar documents
    results = collection.query(query_texts=[question], n_results=5)

    # Prepare response
    response = []
    for i in range(len(results["documents"][0])):
        response.append(
            {"text": results["documents"][0][i], "metadata": results["metadatas"][0][i]}
        )

    return {"question": question, "results": response}


# ---------------- Delete Collection ----------------
@app.delete("/delete_collection")
def delete_collection_api(request: CollectionDeleteRequest):
    collection_name = request.collection_name
    try:
        collection = chroma_client.get_collection(name=collection_name)
        chroma_client.delete_collection(name=collection_name)
        return {"detail": f"Collection '{collection_name}' deleted successfully."}
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Collection '{collection_name}' not found or could not be deleted: {str(e)}",
        )


# ---------------- List Collections ----------------
@app.get("/all_collections")
def get_all_collections():
    collections = [c.name for c in chroma_client.list_collections()]
    return {"collections": collections}
