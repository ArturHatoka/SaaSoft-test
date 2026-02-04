<template>
  <v-sheet class="panel" rounded="xl">
    <div class="panel__header">
      <div>
        <h1 class="panel__title">{{ t('app.title') }}</h1>
        <p class="panel__subtitle">{{ t('app.subtitle') }}</p>
        <div class="field-hint">
          <v-icon icon="mdi-information-outline" size="16" />
          {{ t('hint.label') }}
        </div>
      </div>
      <v-btn
        class="add-btn"
        icon="mdi-plus"
        size="large"
        :aria-label="t('actions.add')"
        @click="handleAdd"
      />
    </div>

    <div class="fields-header">
      <div>{{ t('table.label') }}</div>
      <div>{{ t('table.type') }}</div>
      <div>{{ t('table.login') }}</div>
      <div>{{ t('table.password') }}</div>
      <div></div>
    </div>

    <div v-if="accounts.length === 0" class="empty-state">
      {{ t('empty.list') }}
    </div>

    <div v-else class="account-list">
      <v-card
        v-for="account in accounts"
        :key="account.id"
        class="account-card"
        elevation="0"
      >
        <div class="account-row">
          <v-text-field
            v-model="account.labelInput"
            :label="t('table.label')"
            :placeholder="t('placeholders.label')"
            maxlength="50"
            counter
            :error="labelErrors(account).length > 0"
            :error-messages="labelErrors(account)"
            @blur="handleLabelBlur(account)"
          />

          <v-select
            v-model="account.type"
            :items="typeOptions"
            :label="t('table.type')"
            :error="typeErrors(account).length > 0"
            :error-messages="typeErrors(account)"
            @update:model-value="handleTypeChange(account)"
          />

          <v-text-field
            v-model="account.login"
            :label="t('table.login')"
            maxlength="100"
            counter
            :error="loginErrors(account).length > 0"
            :error-messages="loginErrors(account)"
            @blur="markTouched(account.id, 'login')"
          />

          <template v-if="isLocal(account)">
            <v-text-field
              v-model="account.password"
              :label="t('table.password')"
              type="password"
              maxlength="100"
              counter
              :error="passwordErrors(account).length > 0"
              :error-messages="passwordErrors(account)"
              @blur="markTouched(account.id, 'password')"
            />
          </template>
          <div v-else class="empty-state" style="padding: 14px;">
            {{ t('empty.password') }}
          </div>

          <div class="account-actions">
            <v-btn
              icon="mdi-trash-can-outline"
              variant="text"
              color="error"
              :aria-label="t('actions.remove')"
              @click="handleRemove(account.id)"
            />
          </div>
        </div>
      </v-card>
    </div>
  </v-sheet>
</template>

<script setup lang="ts">
import { useAccountsForm } from '@/composables/useAccountsForm'

const {
  t,
  accounts,
  typeOptions,
  isLocal,
  handleAdd,
  handleRemove,
  handleLabelBlur,
  handleTypeChange,
  markTouched,
  labelErrors,
  typeErrors,
  loginErrors,
  passwordErrors,
} = useAccountsForm()
</script>