import { Module } from "@nestjs/common";
import { CanaryService } from "./canary.service";
import { CanaryController } from "./canary.controller";

@Module({
  controllers: [CanaryController],
  providers: [CanaryService],
})
export class CanaryModule {}
