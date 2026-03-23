import { Controller, Get } from "@nestjs/common";
import { CanaryService } from "./canary.service";

@Controller("canary")
export class CanaryController {
  constructor(private readonly canaryService: CanaryService) {}

  @Get("latest")
  async getLatestCanary() {
    return this.canaryService.getLatestCanary();
  }
}
