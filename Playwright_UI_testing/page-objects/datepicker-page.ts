import { expect, Page } from "@playwright/test";
import { step } from '../helpers/test-step-decorator';
import { HelperBase } from "./helper-base";

export class DatepickerPage extends HelperBase {

    constructor(page: Page) {
        super(page);

    }

    @step
    async selectCommonDatepickerDateFromToday(daysFromToday: number = 0) {

        const calendarInputField = this.page.getByPlaceholder('Form Picker')
        await calendarInputField.click()
        const expectedDate = await this.selectDateInTheCalendarCalendar(daysFromToday)
        await expect(calendarInputField).toHaveValue(expectedDate)
    }
    @step
    async selectDatepickerWithRangeFromToday(daysFromTodayStart: number, daysFromTodayEnd: number) {
        const calendarInputField = this.page.getByPlaceholder('Range Picker')
        await calendarInputField.click()
        const expectedDateStart = await this.selectDateInTheCalendarCalendar(daysFromTodayStart)
        const expectedDateEnd = await this.selectDateInTheCalendarCalendar(daysFromTodayEnd)
        const expectedRangeDate = `${expectedDateStart} - ${expectedDateEnd}`
        await expect(calendarInputField).toHaveValue(expectedRangeDate)

    }


    private async selectDateInTheCalendarCalendar(daysFromToday: number) {
        const date = new Date()
        date.setDate(date.getDate() + daysFromToday)
        const expectedDay = date.getDate().toString()
        const expectedMonth = date.toLocaleString('En-US', { month: 'short' })
        const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
        const expectedYear = date.getFullYear()
        const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

        let currentMonthYear = await this.page.locator('nb-calendar-view-mode').textContent()
        const expectedMonthYear = `${expectedMonthLong} ${expectedYear}`
        while (!currentMonthYear?.includes(expectedMonthYear)) {
            await this.page.locator('.next-month').click()
            currentMonthYear = await this.page.locator('nb-calendar-view-mode').textContent()
        }
        await this.page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
        return expectedDate
    }
}