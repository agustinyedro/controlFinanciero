<script setup lang="ts">
import { ref } from "vue";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-vue-next";
import {
  DatePickerRoot,
  DatePickerField,
  DatePickerTrigger,
  DatePickerContent,
  DatePickerArrow,
  DatePickerCalendar,
  DatePickerHeader,
  DatePickerPrev,
  DatePickerNext,
  DatePickerHeading,
  DatePickerGrid,
  DatePickerGridHead,
  DatePickerGridBody,
  DatePickerGridRow,
  DatePickerHeadCell,
  DatePickerCell,
  DatePickerCellTrigger,
  DatePickerInput,
} from "radix-vue";
import UButton from "@/components/ui/UButton.vue";

const selectedDate = ref<Date | null>(null);
</script>

<template>
  <DatePickerRoot v-model:selected-date="selectedDate">
    <!-- Field -->
    <DatePickerField
      v-slot="{ segments }"
      class="flex items-center justify-between rounded-lg border p-1 w-40"
    >
      <div class="flex-1 flex justify-center">
        <template v-for="segment in segments" :key="segment.part">
          <DatePickerInput :part="segment.part" class="text-center">
            {{ segment.value || "Select date" }}
          </DatePickerInput>
        </template>
      </div>
      <DatePickerTrigger class="p-1 rounded-md">
        <Calendar class="w-5 h-5" />
      </DatePickerTrigger>
    </DatePickerField>

    <!-- Content / Calendar -->
    <DatePickerContent
      :side-offset="4"
      class="bg-white rounded-xl shadow-lg p-4"
    >
      <DatePickerArrow class="fill-white" />

      <DatePickerCalendar v-slot="{ weekDays, grid }">
        <!-- Header with Prev / Next -->
        <DatePickerHeader class="flex items-center justify-between mb-4">
          <DatePickerPrev>
            <UButton variant="outline" size="sm" as-child>
              <ChevronLeft class="w-6 h-6" />
            </UButton>
          </DatePickerPrev>

          <DatePickerHeading class="font-medium text-sm" />

          <DatePickerNext>
            <UButton variant="outline" size="sm" as-child>
              <ChevronRight class="w-6 h-6" />
            </UButton>
          </DatePickerNext>
        </DatePickerHeader>

        <!-- Grid -->
        <div class="flex flex-col gap-4 sm:flex-row sm:gap-4">
          <DatePickerGrid v-for="month in grid" :key="month.value.toString()">
            <DatePickerGridHead>
              <DatePickerGridRow class="flex w-full justify-between mb-1">
                <DatePickerHeadCell
                  v-for="day in weekDays"
                  :key="day"
                  class="w-8 text-xs text-gray-500"
                >
                  {{ day }}
                </DatePickerHeadCell>
              </DatePickerGridRow>
            </DatePickerGridHead>

            <DatePickerGridBody>
              <DatePickerGridRow
                v-for="(week, rowIndex) in month.rows"
                :key="rowIndex"
                class="flex w-full"
              >
                <DatePickerCell
                  v-for="dayDate in week"
                  :key="dayDate.toString()"
                  :date="dayDate"
                >
                  <DatePickerCellTrigger
                    :day="dayDate"
                    :month="month.value"
                    class="w-8 h-8 flex items-center justify-center rounded-md text-sm hover:bg-gray-200 data-[selected]:bg-blue-500 data-[selected]:text-white"
                  />
                </DatePickerCell>
              </DatePickerGridRow>
            </DatePickerGridBody>
          </DatePickerGrid>
        </div>
      </DatePickerCalendar>
    </DatePickerContent>
  </DatePickerRoot>
</template>
