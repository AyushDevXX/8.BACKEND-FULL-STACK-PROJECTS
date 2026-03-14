
// function for extraction videoId from url
export const getVideoId = (url) => {
    const regex = /(?:v=|youtu\.be\/|\/embed\/)([A-Za-z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
}
