import { Module } from '@nestjs/common'
import { DbModule } from '../db/db.module.js'
import { WorkJournalController } from './work-journal.controller.js'
import { WorkJournalEntriesService } from './work-journal-entries.service.js'
import { WorkJournalWorkTypesService } from './work-journal-work-types.service.js'

@Module({
  imports: [DbModule],
  controllers: [WorkJournalController],
  providers: [WorkJournalWorkTypesService, WorkJournalEntriesService],
})
export class WorkJournalModule {}
