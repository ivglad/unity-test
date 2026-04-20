import { Module } from '@nestjs/common'
import { HealthController } from './health/health.controller.js'
import { WorkJournalModule } from './work-journal/work-journal.module.js'

@Module({
  imports: [WorkJournalModule],
  controllers: [HealthController],
})
export class AppModule {}
