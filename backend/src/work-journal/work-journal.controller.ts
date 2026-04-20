import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Inject,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common'
import {
  parseCreateEntryPayload,
  parseCreateWorkTypePayload,
  parseEntryId,
  parseListEntriesQuery,
  parsePatchEntryPayload,
  parsePatchWorkTypePayload,
  parseWorkTypeId,
} from './work-journal.validation.js'
import { WORK_JOURNAL_MESSAGES } from './work-journal.messages.js'
import { WorkJournalEntriesService } from './work-journal-entries.service.js'
import { WorkJournalWorkTypesService } from './work-journal-work-types.service.js'

@Controller()
export class WorkJournalController {
  constructor(
    @Inject(WorkJournalWorkTypesService) private readonly workTypesService: WorkJournalWorkTypesService,
    @Inject(WorkJournalEntriesService) private readonly entriesService: WorkJournalEntriesService,
  ) {}

  @Get('work-types')
  async getWorkTypes() {
    return this.workTypesService.listWorkTypes()
  }

  @Post('work-types')
  async createWorkType(@Body() body: unknown) {
    const payload = parseCreateWorkTypePayload(body)
    return this.workTypesService.createWorkType(payload)
  }

  @Patch('work-types/:id')
  async patchWorkType(@Param('id') id: string, @Body() body: unknown) {
    const workTypeId = parseWorkTypeId(id)
    const payload = parsePatchWorkTypePayload(body)
    const updated = await this.workTypesService.updateWorkType(workTypeId, payload)

    if (!updated) {
      throw new NotFoundException(WORK_JOURNAL_MESSAGES.workTypeNotFound)
    }

    return updated
  }

  @Delete('work-types/:id')
  @HttpCode(204)
  async deleteWorkType(@Param('id') id: string) {
    const workTypeId = parseWorkTypeId(id)
    const deleted = await this.workTypesService.deleteWorkType(workTypeId)

    if (!deleted) {
      throw new NotFoundException(WORK_JOURNAL_MESSAGES.workTypeNotFound)
    }
  }

  @Get('work-entries')
  async getWorkEntries(@Query() query: Record<string, unknown>) {
    const parsedQuery = parseListEntriesQuery(query)
    return this.entriesService.listEntries(parsedQuery)
  }

  @Post('work-entries')
  async createWorkEntry(@Body() body: unknown) {
    const payload = parseCreateEntryPayload(body)
    return this.entriesService.createEntry(payload)
  }

  @Patch('work-entries/:id')
  async patchWorkEntry(@Param('id') id: string, @Body() body: unknown) {
    const entryId = parseEntryId(id)
    const payload = parsePatchEntryPayload(body)
    const updated = await this.entriesService.updateEntry(entryId, payload)

    if (!updated) {
      throw new NotFoundException(WORK_JOURNAL_MESSAGES.workEntryNotFound)
    }

    return updated
  }

  @Delete('work-entries/:id')
  @HttpCode(204)
  async deleteWorkEntry(@Param('id') id: string) {
    const entryId = parseEntryId(id)
    const deleted = await this.entriesService.deleteEntry(entryId)

    if (!deleted) {
      throw new NotFoundException(WORK_JOURNAL_MESSAGES.workEntryNotFound)
    }
  }
}
