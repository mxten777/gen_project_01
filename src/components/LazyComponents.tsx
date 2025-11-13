import { lazy } from 'react';

// 지연 로딩을 위한 컴포넌트 동적 임포트
export const DashboardPage = lazy(() => 
  import('../modules/dashboard/DashboardPage').then(module => ({ default: module.default }))
);

export const ApprovalPage = lazy(() => 
  import('../modules/approval/ApprovalPage').then(module => ({ default: module.default }))
);

export const QuotePage = lazy(() => 
  import('../modules/quote/QuotePage').then(module => ({ default: module.default }))
);

export const ReminderPage = lazy(() => 
  import('../modules/reminder/ReminderPage').then(module => ({ default: module.default }))
);

export const HelpdeskPage = lazy(() => 
  import('../modules/helpdesk/HelpdeskPage').then(module => ({ default: module.default }))
);

// 차트 라이브러리 지연 로딩
export const ChartComponents = lazy(() => 
  import('recharts').then(module => ({
    default: {
      ResponsiveContainer: module.ResponsiveContainer,
      XAxis: module.XAxis,
      YAxis: module.YAxis,
      CartesianGrid: module.CartesianGrid,
      Tooltip: module.Tooltip,
      Legend: module.Legend,
      AreaChart: module.AreaChart,
      Area: module.Area,
      LineChart: module.LineChart,
      Line: module.Line,
      BarChart: module.BarChart,
      Bar: module.Bar,
      PieChart: module.PieChart,
      Pie: module.Pie,
      Cell: module.Cell,
    }
  }))
);

// PDF 생성 라이브러리 지연 로딩
export const PDFGenerator = lazy(() => 
  import('jspdf').then(module => ({ default: module.default }))
);

// 아이콘 라이브러리 지연 로딩
export const Icons = lazy(() => 
  import('lucide-react').then(module => ({
    default: {
      CheckCircle: module.CheckCircle,
      AlertCircle: module.AlertCircle,
      AlertTriangle: module.AlertTriangle,
      Info: module.Info,
      X: module.X,
      Menu: module.Menu,
      Settings: module.Settings,
      User: module.User,
      Bell: module.Bell,
      Search: module.Search,
      Filter: module.Filter,
      Download: module.Download,
      Upload: module.Upload,
      Edit: module.Edit,
      Delete: module.Delete,
      Plus: module.Plus,
      Minus: module.Minus,
      ChevronLeft: module.ChevronLeft,
      ChevronRight: module.ChevronRight,
      ChevronUp: module.ChevronUp,
      ChevronDown: module.ChevronDown,
    }
  }))
);