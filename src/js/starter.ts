import '../css/tailwind.css'
import '../css/starter.css'

import ResourcesLoader from './lib/resources-loader'

declare global {
    interface Window {
        __ENV__: any
    }
}

const resourcesLoader = new ResourcesLoader('app')
resourcesLoader.errorMessage = 'Oups...'
resourcesLoader.addResources(window.__ENV__.resources)
