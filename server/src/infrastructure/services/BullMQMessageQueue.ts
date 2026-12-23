import type { ILogger } from "#application/ports/services/ILogger.js";
import type { IMessageQueue } from "#application/ports/services/IMessageQueue.js";
import type { Queue } from "bullmq";

export class BullMQMessageQueue implements IMessageQueue {
  constructor(
    private readonly _logger: ILogger,
    private readonly getNotificationQueue: () => Queue
  ) {}
  async addJob(jobName: string, payload: unknown): Promise<string> {
    const res = await this.getNotificationQueue().add(jobName, payload);
    this._logger.info("Add TO Queue", `${res.id}hh`);
    return res.id!;
  }
}
