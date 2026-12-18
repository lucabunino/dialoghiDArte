import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
	api: {
		projectId: '97k1o04u',
		dataset: 'production',
	},
	studioHost: 'dialoghidarte',
	deployment: {
		appId: 'ou0bx4lsei1xz6d2yjqh330k',
		autoUpdates: false,
	},
})
