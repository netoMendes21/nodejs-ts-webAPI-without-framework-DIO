import { PodcastModel } from "./Podcast-model";

export interface PodcastTransferModel {
  statusCode: number;
  body: PodcastModel[];
}
