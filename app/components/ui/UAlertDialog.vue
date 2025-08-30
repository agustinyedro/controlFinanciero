<script setup lang="ts">
import {
  DropdownMenuRoot,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuGroup,
} from "radix-vue";
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger
      class="px-3 py-2 rounded-md bg-gray-200 hover:bg-gray-300"
    >
      Abrir
    </DropdownMenuTrigger>

    <DropdownMenuContent
      class="min-w-[180px] rounded-xl border border-gray-200 bg-white p-2 shadow-lg"
    >
      <DropdownMenuLabel class="px-2 text-sm font-semibold text-gray-600">
        Opciones
      </DropdownMenuLabel>

      <DropdownMenuSeparator class="my-1 h-px bg-gray-200" />

      <DropdownMenuGroup>
        <DropdownMenuItem
          class="flex cursor-pointer items-center rounded-md px-2 py-1.5 text-sm hover:bg-gray-100"
        >
          Perfil
        </DropdownMenuItem>

        <DropdownMenuItem
          class="flex cursor-pointer items-center rounded-md px-2 py-1.5 text-sm hover:bg-gray-100"
        >
          Configuración
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenuRoot>
</template>
