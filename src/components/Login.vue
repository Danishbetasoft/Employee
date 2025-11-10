<template>
  <v-container fluid class="bg-background">
    <v-row no-gutters class="h-screen">
      <!-- Theme Toggle -->
      <v-btn icon class="position-absolute top-2 right-2 ma-2" @click="toggleTheme">
        <v-icon>
          {{
            theme.global.name.value === 'lightTheme'
              ? 'mdi-weather-night'
              : 'mdi-white-balance-sunny'
          }}
        </v-icon>
      </v-btn>

      <!-- Left Side -->
      <v-col
        cols="12"
        md="6"
        class="d-flex align-center justify-center"
        :class="theme.global.current.value.dark ? 'bg-surface-dark' : 'bg-surface'"
      >
        <v-card
          flat
          width="500"
          class="pa-6"
          :class="theme.global.current.value.dark ? 'bg-surface-dark' : 'bg-surface'"
        >
          <v-img src="/src/assets/logo.svg" max-width="40" class="mb-6"></v-img>

          <h2 class="text-h4 mb-2" style="font-family: Inter">Get Started Now</h2>
          <p class="text-body-2 mb-6" style="font-family: Inter">
            Enter your credentials to access your account
          </p>

          <div class="d-flex justify-between items-center mt-10 mb-5">
            <v-btn
              variant="outlined"
              class="mb-3 rounded-lg b-gray text-capitalize mr-2"
              prepend-icon="mdi-google"
            >
              Log in with Google
            </v-btn>
            <v-btn
              variant="outlined"
              class="mb-6 rounded-lg b-gray text-capitalize"
              prepend-icon="mdi-apple"
            >
              Log in with Apple
            </v-btn>
          </div>

          <v-divider>or</v-divider>

          <v-form ref="loginForm" v-model="formValid" class="mt-10">
            <v-text-field
              v-model="username"
              label="Username"
              variant="outlined"
              density="comfortable"
              class="mb-3"
              required
            />
            <v-text-field
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              label="Password"
              variant="outlined"
              density="comfortable"
              class="mb-3"
              required
              :append-inner-icon="showPassword ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
              @click:append-inner="togglePasswordVisibility"
            />

            <v-btn
              @click="submitLogin"
              :disabled="!formValid"
              type="submit"
              color="primary text-capitalize"
              block
              size="large"
              rounded="lg"
              class="mb-2"
            >
              Login
            </v-btn>
          </v-form>
          <v-alert v-if="errorMsg" type="error" dense outlined class="mt-4">
            {{ errorMsg }}
          </v-alert>
          <div class="text-center mt-4 text-body-2">
            Have an account?
            <a href="#" class="text-primary text-decoration-none">Sign in</a>
          </div>

          <div class="text-center text-caption text-medium-emphasis mt-8">
            © 2025 Employee. All rights reserved.
          </div>
        </v-card>
      </v-col>

      <!-- Right Side -->
      <v-col
        cols="12"
        md="6"
        class="d-flex align-center position-relative rounded-xl pa-10"
        :class="theme.global.current.value.dark ? 'bg-primary-darken-2' : 'bg-primary'"
      >
        <div class="px-6">
          <h2 class="text-h4 mb-4 text-white">The simplest way to manage <br />your workforce</h2>
          <p class="text-body-3 text-white mb-6" style="font-family: Inter">
            Enter your credentials to access your account
          </p>

          <v-img src="/src/assets/login.png" max-width="420" class="w-"></v-img>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useTheme } from 'vuetify'
const username = ref('')
const password = ref('')
const formValid = ref(false)
const errorMsg = ref('')
const showPassword = ref(false)

const router = useRouter()
const authStore = useAuthStore()
import { nextTick } from 'vue'
const theme = useTheme()
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}
const toggleTheme = () => {
  theme.global.name.value = theme.global.name.value === 'lightTheme' ? 'darkTheme' : 'lightTheme'
}
onMounted(() => {
  nextTick(() => {
    if (authStore.isAuthenticated) {
      router.push('/dashboard')
    }
  })
})

async function submitLogin() {
  errorMsg.value = ''
  const success = await authStore.login(username.value, password.value)
  if (success) {
    router.push('/dashboard')
  } else {
    errorMsg.value = 'Invalid credentials'
  }
}
</script>

<style scoped>
.b-gray {
  border-color: #e1e1e1;
}
</style>
