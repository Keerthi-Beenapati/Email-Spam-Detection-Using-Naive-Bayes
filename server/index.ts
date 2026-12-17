import "dotenv/config";
import express, { type Request, type Response, type NextFunction } from "express";
import { createServer } from "node:http";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";

const app = express();
const httpServer = createServer(app);

app.use(express.json({
  verify: (req, _res, buffer) => {
    (req as Request & { rawBody?: Buffer }).rawBody = buffer;
  },
}));
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const started = Date.now();
  res.on("finish", () => {
    if (req.path.startsWith("/api")) {
      console.log(`${req.method} ${req.path} ${res.statusCode} ${Date.now() - started}ms`);
    }
  });
  next();
});

async function startServer() {
  try {
    await registerRoutes(httpServer, app);

    app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
      console.error("Request error:", err);
      if (res.headersSent) return next(err);
      return res.status(err.status || err.statusCode || 500).json({
        message: err.message || "Internal server error",
      });
    });

    if (process.env.NODE_ENV === "production") {
      serveStatic(app);
    } else {
      const { setupVite } = await import("./vite");
      // setupVite expects (httpServer, expressApp), in this order.
      await setupVite(httpServer, app);
    }

    const port = Number(process.env.PORT) || 5000;
   httpServer.listen(port, "127.0.0.1", () => {
  console.log("Email Spam Detection is running");
});
  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
}

void startServer();
