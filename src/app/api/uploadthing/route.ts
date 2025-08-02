
// API route for handling file uploads using UploadThing
import { createRouteHandler } from "uploadthing/next";

// Import the file router configuration
import { ourFileRouter } from "./core";

// Export GET and POST handlers for file uploads
// This enables file upload endpoints at /api/uploadthing
export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
});
