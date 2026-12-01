import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import BrandMark from './components/BrandMark.vue'
import PlanTable from './components/PlanTable.vue'
import StatusBadge from './components/StatusBadge.vue'
import CompatibilityMatrix from './components/CompatibilityMatrix.vue'
import PerformanceReport from './components/PerformanceReport.vue'
import AvailabilityMatrix from './components/AvailabilityMatrix.vue'
import NetworkPath from './components/NetworkPath.vue'
import InfrastructureSnapshot from './components/InfrastructureSnapshot.vue'
import BrandCard from './components/BrandCard.vue'
import './styles/tokens.css'
import './styles/main.css'
import './styles/components.css'
import './styles/home.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('BrandMark', BrandMark)
    app.component('PlanTable', PlanTable)
    app.component('StatusBadge', StatusBadge)
    app.component('CompatibilityMatrix', CompatibilityMatrix)
    app.component('PerformanceReport', PerformanceReport)
    app.component('AvailabilityMatrix', AvailabilityMatrix)
    app.component('NetworkPath', NetworkPath)
    app.component('InfrastructureSnapshot', InfrastructureSnapshot)
    app.component('BrandCard', BrandCard)
  },
}
