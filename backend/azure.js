const { BlobServiceClient } = require('@azure/storage-blob');

function createBlobServiceClient() {
  const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
  if (!connectionString) {
    throw new Error('AZURE_STORAGE_CONNECTION_STRING is not set');
  }
  return BlobServiceClient.fromConnectionString(connectionString);
}

async function uploadBufferToAzure({ containerName, buffer, blobName, contentType }) {
  const blobServiceClient = createBlobServiceClient();
  const containerClient = blobServiceClient.getContainerClient(containerName);
  await containerClient.createIfNotExists({ access: 'container' });
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  const options = contentType ? { blobHTTPHeaders: { blobContentType: contentType } } : undefined;
  await blockBlobClient.uploadData(buffer, options);
  return {
    url: blockBlobClient.url,
    container: containerName,
    blob: blobName,
  };
}

module.exports = { uploadBufferToAzure };


