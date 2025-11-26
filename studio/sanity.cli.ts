import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'bh3iqcel', // معرف مشروعك
    dataset: 'production'
  },
  deployment: {
    appId: 'w27lrco491cqxkurxm2nrv40', // المعرف الجديد الذي ظهر لك
  },
  autoUpdates: true,
})