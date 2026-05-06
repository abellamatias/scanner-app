import AsyncStorage from "@react-native-async-storage/async-storage"

const KEYS = {
  serverUrl: "scanner.serverUrl",
  pressEnter: "scanner.pressEnter",
  haptics: "scanner.haptics",
  continuous: "scanner.continuous",
} as const

export async function loadSettings() {
  try {
    const [serverUrl, pressEnter, haptics, continuous] = await Promise.all([
      AsyncStorage.getItem(KEYS.serverUrl),
      AsyncStorage.getItem(KEYS.pressEnter),
      AsyncStorage.getItem(KEYS.haptics),
      AsyncStorage.getItem(KEYS.continuous),
    ])

    return {
      serverUrl: serverUrl ?? "",
      pressEnter: pressEnter === null ? true : pressEnter === "1",
      haptics: haptics === null ? true : haptics === "1",
      continuous: continuous === null ? false : continuous === "1",
    }
  } catch {
    return { serverUrl: "", pressEnter: true, haptics: true, continuous: false }
  }
}

export async function saveServerUrl(url: string) {
  await AsyncStorage.setItem(KEYS.serverUrl, url)
}

export async function saveBool(key: keyof typeof KEYS, value: boolean) {
  await AsyncStorage.setItem(KEYS[key], value ? "1" : "0")
}
