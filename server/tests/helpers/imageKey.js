// The website holds a file URL, the API holds the file name without extension
export const imageKey = (url) => url && url.split("/").pop().split(".")[0];
