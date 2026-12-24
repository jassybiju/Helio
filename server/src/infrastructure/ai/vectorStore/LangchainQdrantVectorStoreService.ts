import type {
  IVectorDocument,
  IVectorStoreService,
} from "#application/ports/services/IVectorStoreService.js";
import { TaskType } from "@google/generative-ai";
import type { Document } from "@langchain/core/documents";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { QdrantVectorStore } from "@langchain/qdrant";

export class LangchainQdrantVectorStoreService implements IVectorStoreService {
  private constructor(private readonly _vectorStore: QdrantVectorStore) {}

  static async create() {
    const url = process.env.QDRANT_URL?.trim() || process.env.QUANT_URL?.trim();
    if (!url) throw new Error("Set QDRANT_URL to enable Qdrant");

    const apiKey = process.env.QDRANT_API_KEY;
    const embeddings = new GoogleGenerativeAIEmbeddings({
      model: "gemini-embedding-001",
      taskType: TaskType.RETRIEVAL_DOCUMENT,
    });
    const vectorStore = await QdrantVectorStore.fromExistingCollection(
      embeddings,
      {
        collectionName: process.env.QDRANT_COLLECTION || "docs",
        ...(apiKey ? { apiKey } : {}),
        url,
      }
    );

    return new LangchainQdrantVectorStoreService(vectorStore);
  }

  async addDocuments(documents: Document[]) {
    return await this._vectorStore.addDocuments(documents);
  }

  async search(query: string) {
    const similiaritySearch = await this._vectorStore.similaritySearch(
      query,
      2
    );

    return similiaritySearch as IVectorDocument[];
  }
}
