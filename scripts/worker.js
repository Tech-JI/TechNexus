import html from './admin.html'
import worker from './preview-worker.js'
export { WorkshopViews } from './preview-worker.js'

export default {
  fetch(request, env) {
    return worker.fetch(request, env, html)
  }
}
