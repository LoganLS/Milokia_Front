<script setup lang="ts">
import { AnswerDialogue, Dialogue } from '@/types/interfaces/api/game'
import { PropType } from 'vue'
import MonologueDialogue from '@/components/game/Dialogue/MonologueDialogue.vue'
import NotificationDialogue from '@/components/game/Dialogue/NotificationDialogue.vue'
import EventDialogue from '@/components/game/Dialogue/EventDialogue.vue'
import ConversationOrChoiceDialogue from '@/components/game/Dialogue/ConversationOrChoiceDialogue.vue'
import ChoiceDialogue from '@/components/game/Dialogue/ChoiceDialogue.vue'
import { DialogueTypeEnum } from '@/enums/dialogueTypeEnum'
import { useGameStore } from '@/stores/game'
import { Hero } from '@/types/interfaces/api/hero'
import { answerDialog } from '@/services/api/game'

defineProps({
  dialogue: {
    type: Object as PropType<Dialogue>,
    required: true,
  },
  hero: {
    type: Object as PropType<Hero>,
    required: true,
  },
})

const gameStore = useGameStore()
const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL

async function onSelectAnswer(answer: AnswerDialogue) {
  if (!gameStore.isLoadingAction) {
    await answerDialog(answer.dialogueId)
  }
}
</script>

<template>
  <div v-if="dialogue" class="dialogue-screen">
    <div class="dialogue-center">
      <MonologueDialogue
        v-if="dialogue.dialogueType === DialogueTypeEnum.MONOLOGUE"
        :dialogue="dialogue"
      />
      <NotificationDialogue
        v-if="dialogue.dialogueType === DialogueTypeEnum.NOTIFICATION"
        :dialogue="dialogue"
      />
      <EventDialogue v-if="dialogue.dialogueType === DialogueTypeEnum.EVENT" :dialogue="dialogue" />
      <ConversationOrChoiceDialogue
        v-if="
          dialogue.dialogueType === DialogueTypeEnum.CONVERSATION ||
          dialogue.dialogueType === DialogueTypeEnum.CHOICE
        "
        :dialogue="dialogue"
      />
    </div>

    <div class="dialogue-bottom">
      <VRow>
        <VCol cols="2" class="pa-0">
          <VImg :src="apiPath + hero.profilePicture" cover height="230px" />
        </VCol>
        <VCol cols="10" class="section-answers">
          <div
            v-for="(answer, index) in dialogue.dialogueDetail.answers"
            :key="index"
            class="answers bg-secondary"
            :class="{ disabled: gameStore.isLoadingAction }"
            @click="onSelectAnswer(answer)"
          >
            {{ answer.answer }}
          </div>
        </VCol>
      </VRow>
    </div>
  </div>
</template>

<style scoped>
.dialogue-screen {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.dialogue-center {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.section-answers {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  z-index: 5;
}

.answers {
  cursor: pointer;
  padding: 12px 15px;
  transition: background-color 0.2s ease;
}

.answers:not(.disabled):hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-left: 3px solid white;
}

.answers.disabled {
  opacity: 0.8;
  pointer-events: none;
}

.dialogue-bottom {
  overflow: hidden;
}
</style>
