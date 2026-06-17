import React, { useState } from 'react';
import styles from './ShowcaseDashboard.module.scss';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import TokenCustomizer from './TokenCustomizer';
import AnalyticsDashboard from './AnalyticsDashboard';

// Import Custom Components
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { TextArea } from '../components/TextArea';
import { Checkbox } from '../components/Checkbox';
import { Radio } from '../components/Radio';
import { Select } from '../components/Select';
import type { SelectOption } from '../components/Select';
import { Toggle } from '../components/Toggle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Alert } from '../components/Alert';
import { Tooltip } from '../components/Tooltip';
import { Modal } from '../components/Modal';
import { NavBar } from '../components/NavBar';
import type { NavBarLink } from '../components/NavBar';
import { Sidebar } from '../components/Sidebar';
import type { SidebarItem } from '../components/Sidebar';
import { Tabs } from '../components/Tabs';
import type { TabItem } from '../components/Tabs';
import { Accordion } from '../components/Accordion';
import type { AccordionItem } from '../components/Accordion';
import { Pagination } from '../components/Pagination';
import { Breadcrumbs } from '../components/Breadcrumbs';
import type { BreadcrumbItem } from '../components/Breadcrumbs';
import { Table } from '../components/Table';
import type { TableColumn } from '../components/Table';
import { Loader } from '../components/Loader';

// Icons
import {
  Sun, Moon, Settings, Search, Copy, Check, Monitor, Tablet as TabletIcon, Smartphone,
  BarChart3, Info, Keyboard
} from 'lucide-react';

export const ShowcaseDashboard: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewportWidth, setViewportWidth] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // --- PLAYGROUND KNOB STATES ---
  // Button
  const [btnVariant, setBtnVariant] = useState<'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'danger'>('primary');
  const [btnSize, setBtnSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [btnLoading, setBtnLoading] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnText, setBtnText] = useState('Click Me');
  
  // Input
  const [inputLabel, setInputLabel] = useState('Username');
  const [inputPlaceholder, setInputPlaceholder] = useState('Enter username');
  const [inputError, setInputError] = useState('');
  const [inputSuccess, setInputSuccess] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);
  const [inputValue, setInputValue] = useState('');

  // Text Area
  const [textLabel, setTextLabel] = useState('Description');
  const [textPlaceholder, setTextPlaceholder] = useState('Write something details...');
  const [textResize, setTextResize] = useState<'none' | 'vertical' | 'both'>('vertical');
  const [textError, setTextError] = useState('');
  const [textDisabled, setTextDisabled] = useState(false);
  const [textValue, setTextValue] = useState('');

  // Checkbox & Radio & Toggle
  const [chkLabel, setChkLabel] = useState('Subscribe to newsletter');
  const [chkChecked, setChkChecked] = useState(false);
  const [chkIndeterminate, setChkIndeterminate] = useState(false);
  const [chkDisabled, setChkDisabled] = useState(false);

  const [radSelected, setRadSelected] = useState('option1');
  const [radDisabled, setRadDisabled] = useState(false);

  const [togLabel, setTogLabel] = useState('Enable push notifications');
  const [togChecked, setTogChecked] = useState(false);
  const [togSize, setTogSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [togDisabled, setTogDisabled] = useState(false);

  // Select
  const [selVal, setSelVal] = useState('orange');
  const [selDisabled, setSelDisabled] = useState(false);
  const [selError, setSelError] = useState('');
  const selectOptions: SelectOption[] = [
    { value: 'apple', label: '🍎 Apple' },
    { value: 'orange', label: '🍊 Orange' },
    { value: 'banana', label: '🍌 Banana' },
    { value: 'grape', label: '🍇 Grape' },
  ];

  // Card
  const [cardHover, setCardHover] = useState(true);
  const [cardOutline, setCardOutline] = useState(true);
  const [cardTitle, setCardTitle] = useState('Premium Design System');
  const [cardDesc, setCardDesc] = useState('Built for scalable applications');
  const [cardBody, setCardBody] = useState('This UI Kit is configured using design tokens, CSS variables, and SASS modules to allow full theme customization.');

  // Badge
  const [badgeVariant, setBadgeVariant] = useState<'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'>('primary');
  const [badgeType, setBadgeType] = useState<'solid' | 'outline' | 'soft'>('soft');
  const [badgeSize, setBadgeSize] = useState<'sm' | 'md'>('md');
  const [badgeText, setBadgeText] = useState('New Release');

  // Alert
  const [alertVariant, setAlertVariant] = useState<'success' | 'warning' | 'danger' | 'info' | 'neutral'>('info');
  const [alertTitle, setAlertTitle] = useState('Information Alert');
  const [alertBody, setAlertBody] = useState('A new update is available. Please review the changelog before updating.');
  const [alertDismiss, setAlertDismiss] = useState(true);

  // Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSize, setModalSize] = useState<'sm' | 'md' | 'lg' | 'full'>('md');
  const [modalTitle, setModalTitle] = useState('Confirm Transaction');

  // Tooltip
  const [toolPos, setToolPos] = useState<'top' | 'bottom' | 'left' | 'right'>('top');
  const [toolText, setToolText] = useState('Helpful tips context');

  // Tabs
  const [tabsVariant, setTabsVariant] = useState<'underline' | 'pills'>('underline');
  const [tabsOrient, setTabsOrient] = useState<'horizontal' | 'vertical'>('horizontal');

  // Accordion
  const [accMultiple, setAccMultiple] = useState(false);

  // Pagination
  const [pagPage, setPagPage] = useState(1);
  const [pagTotal, setPagTotal] = useState(10);

  // Table
  const [tblStriped, setTblStriped] = useState(true);
  const [tblBordered, setTblBordered] = useState(true);
  const [tblHoverable, setTblHoverable] = useState(true);

  // Loader
  const [loadType, setLoadType] = useState<'spinner' | 'bar' | 'skeleton'>('spinner');
  const [loadSize, setLoadSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [skeVariant, setSkeVariant] = useState<'text' | 'rect' | 'circle'>('rect');

  // --- SIDEBAR & SEARCH DEFINITIONS ---
  const sidebarItems: SidebarItem[] = [
    { id: 'overview', label: 'Overview', category: 'Foundations' },
    { id: 'analytics', label: 'Analytics Dashboard', category: 'Foundations', icon: <BarChart3 size={16} /> },
    { id: 'button', label: 'Button', category: 'Basic Inputs' },
    { id: 'input', label: 'Input Field', category: 'Basic Inputs' },
    { id: 'textarea', label: 'Text Area', category: 'Basic Inputs' },
    { id: 'checkbox', label: 'Checkbox', category: 'Basic Inputs' },
    { id: 'radio', label: 'Radio Button', category: 'Basic Inputs' },
    { id: 'select', label: 'Select Dropdown', category: 'Basic Inputs' },
    { id: 'toggle', label: 'Toggle Switch', category: 'Basic Inputs' },
    { id: 'card', label: 'Card', category: 'Layout' },
    { id: 'table', label: 'Table', category: 'Layout' },
    { id: 'navbar', label: 'Navigation Bar', category: 'Navigation' },
    { id: 'sidebar', label: 'Sidebar', category: 'Navigation' },
    { id: 'tabs', label: 'Tabs', category: 'Navigation' },
    { id: 'accordion', label: 'Accordion', category: 'Navigation' },
    { id: 'breadcrumbs', label: 'Breadcrumbs', category: 'Navigation' },
    { id: 'pagination', label: 'Pagination', category: 'Navigation' },
    { id: 'modal', label: 'Modal Dialog', category: 'Overlays' },
    { id: 'tooltip', label: 'Tooltip', category: 'Overlays' },
    { id: 'alert', label: 'Alert Notification', category: 'Feedback' },
    { id: 'loader', label: 'Loader / Spinner', category: 'Feedback' },
    { id: 'toast', label: 'Toast Notifications', category: 'Feedback' },
  ];

  // Filter items by search query
  const filteredSidebarItems = sidebarItems.map(item => {
    const isMatched = item.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
                      (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return { ...item, active: item.id === activeTab, hidden: !isMatched };
  }).filter(item => !item.hidden);

  const activeSidebarItem = sidebarItems.find(item => item.id === activeTab);

  const handleSidebarItemClick = (item: SidebarItem) => {
    setActiveTab(item.id);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  // --- DYNAMIC CODE MARKUP GENERATION ---
  const getCodeSnippet = (): string => {
    switch (activeTab) {
      case 'button':
        return `import { Button } from './components/Button';
import { ArrowRight } from 'lucide-react';

export default function ButtonDemo() {
  return (
    <Button
      variant="${btnVariant}"
      size="${btnSize}"
      isLoading={${btnLoading}}
      disabled={${btnDisabled}}
      leftIcon={<ArrowRight size={16} />}
    >
      ${btnText}
    </Button>
  );
}`;
      case 'input':
        return `import { Input } from './components/Input';
import { User } from 'lucide-react';

export default function InputDemo() {
  return (
    <Input
      label="${inputLabel}"
      placeholder="${inputPlaceholder}"
      disabled={${inputDisabled}}
      success={${inputSuccess}}
      error="${inputError}"
      leftIcon={<User size={18} />}
    />
  );
}`;
      case 'textarea':
        return `import { TextArea } from './components/TextArea';

export default function TextAreaDemo() {
  return (
    <TextArea
      label="${textLabel}"
      placeholder="${textPlaceholder}"
      resize="${textResize}"
      disabled={${textDisabled}}
      error="${textError}"
      fullWidth
    />
  );
}`;
      case 'checkbox':
        return `import { Checkbox } from './components/Checkbox';

export default function CheckboxDemo() {
  return (
    <Checkbox
      label="${chkLabel}"
      checked={${chkChecked}}
      indeterminate={${chkIndeterminate}}
      disabled={${chkDisabled}}
      onChange={(e) => console.log(e.target.checked)}
    />
  );
}`;
      case 'radio':
        return `import { Radio } from './components/Radio';

export default function RadioDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Radio
        name="demo-group"
        value="option1"
        label="First Option"
        checked={${radSelected === 'option1'}}
        disabled={${radDisabled}}
        onChange={(e) => setRadSelected(e.target.value)}
      />
      <Radio
        name="demo-group"
        value="option2"
        label="Second Option"
        checked={${radSelected === 'option2'}}
        disabled={${radDisabled}}
        onChange={(e) => setRadSelected(e.target.value)}
      />
    </div>
  );
}`;
      case 'select':
        return `import { Select } from './components/Select';

export default function SelectDemo() {
  const options = [
    { value: 'apple', label: '🍎 Apple' },
    { value: 'orange', label: '🍊 Orange' },
    { value: 'banana', label: '🍌 Banana' }
  ];

  return (
    <Select
      label="Choose Fruit"
      options={options}
      value="${selVal}"
      disabled={${selDisabled}}
      error="${selError}"
      onChange={(val) => console.log(val)}
    />
  );
}`;
      case 'toggle':
        return `import { Toggle } from './components/Toggle';

export default function ToggleDemo() {
  return (
    <Toggle
      label="${togLabel}"
      size="${togSize}"
      checked={${togChecked}}
      disabled={${togDisabled}}
      onChange={(e) => console.log(e.target.checked)}
    />
  );
}`;
      case 'card':
        return `import { Card } from './components/Card';

export default function CardDemo() {
  return (
    <Card hoverable={${cardHover}} outlined={${cardOutline}}>
      <Card.Header>
        <Card.Title>${cardTitle}</Card.Title>
        <Card.Description>${cardDesc}</Card.Description>
      </Card.Header>
      <Card.Body>
        <p>${cardBody}</p>
      </Card.Body>
      <Card.Footer>
        <button style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Action</button>
      </Card.Footer>
    </Card>
  );
}`;
      case 'badge':
        return `import { Badge } from './components/Badge';

export default function BadgeDemo() {
  return (
    <Badge
      variant="${badgeVariant}"
      type="${badgeType}"
      size="${badgeSize}"
    >
      ${badgeText}
    </Badge>
  );
}`;
      case 'alert':
        return `import { Alert } from './components/Alert';

export default function AlertDemo() {
  return (
    <Alert
      variant="${alertVariant}"
      title="${alertTitle}"
      onClose={${alertDismiss} ? () => console.log('closed') : undefined}
    >
      ${alertBody}
    </Alert>
  );
}`;
      case 'tooltip':
        return `import { Tooltip } from './components/Tooltip';
import { Button } from './components/Button';

export default function TooltipDemo() {
  return (
    <Tooltip content="${toolText}" position="${toolPos}">
      <Button variant="outline">Hover or Focus Me</Button>
    </Tooltip>
  );
}`;
      case 'modal':
        return `import { useState } from 'react';
import { Modal } from './components/Modal';
import { Button } from './components/Button';

export default function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="${modalTitle}"
        size="${modalSize}"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p>This is the content within the accessible focus-trapped dialog.</p>
      </Modal>
    </>
  );
}`;
      case 'navbar':
        return `import { NavBar } from './components/NavBar';
import { Sun } from 'lucide-react';

export default function NavBarDemo() {
  const links = [
    { label: 'Home', href: '#', active: true },
    { label: 'Components', href: '#' },
    { label: 'Documentation', href: '#' }
  ];

  return (
    <NavBar
      brandName="AppSystem"
      links={links}
      rightActions={<button><Sun size={18} /></button>}
    />
  );
}`;
      case 'sidebar':
        return `import { Sidebar } from './components/Sidebar';
import { Cpu, Settings } from 'lucide-react';

export default function SidebarDemo() {
  const items = [
    { id: 'overview', label: 'Overview', category: 'Get Started', icon: <Cpu size={16} /> },
    { id: 'settings', label: 'Settings', category: 'Settings', icon: <Settings size={16} /> }
  ];

  return (
    <Sidebar
      items={items}
      collapsed={false}
      onItemClick={(item) => console.log(item)}
      onToggleCollapse={() => console.log('toggle')}
    />
  );
}`;
      case 'tabs':
        return `import { Tabs } from './components/Tabs';

export default function TabsDemo() {
  const tabs = [
    { id: 'tab1', label: 'Tab 1', content: <p>First Panel Content</p> },
    { id: 'tab2', label: 'Tab 2', content: <p>Second Panel Content</p> }
  ];

  return (
    <Tabs
      tabs={tabs}
      variant="${tabsVariant}"
      orientation="${tabsOrient}"
    />
  );
}`;
      case 'accordion':
        return `import { Accordion } from './components/Accordion';

export default function AccordionDemo() {
  const items = [
    { id: 'a1', title: 'Why use design tokens?', content: 'Tokens centralize values.' },
    { id: 'a2', title: 'Is it accessible?', content: 'Yes, keyboard inputs are fully supported.' }
  ];

  return (
    <Accordion
      items={items}
      allowMultiple={${accMultiple}}
    />
  );
}`;
      case 'breadcrumbs':
        return `import { Breadcrumbs } from './components/Breadcrumbs';

export default function BreadcrumbsDemo() {
  const path = [
    { label: 'Home', href: '/' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Showcase' }
  ];

  return <Breadcrumbs items={path} />;
}`;
      case 'pagination':
        return `import { Pagination } from './components/Pagination';

export default function PaginationDemo() {
  return (
    <Pagination
      currentPage={${pagPage}}
      totalPages={${pagTotal}}
      onPageChange={(page) => console.log(page)}
    />
  );
}`;
      case 'table':
        return `import { Table } from './components/Table';

export default function TableDemo() {
  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'role', header: 'Role' },
    { key: 'status', header: 'Status' }
  ];

  const data = [
    { id: 1, name: 'Alice', role: 'Architect', status: 'Active' },
    { id: 2, name: 'Bob', role: 'Engineer', status: 'Offline' }
  ];

  return (
    <Table
      columns={columns}
      data={data}
      striped={${tblStriped}}
      bordered={${tblBordered}}
      hoverable={${tblHoverable}}
    />
  );
}`;
      case 'loader':
        return `import { Loader } from './components/Loader';

export default function LoaderDemo() {
  return (
    <Loader
      type="${loadType}"
      size="${loadSize}"
      variant="${skeVariant}"
      width={120}
      height={20}
    />
  );
}`;
      case 'toast':
        return `import { useToast } from './context/ToastContext';
import { Button } from './components/Button';

export default function ToastDemo() {
  const toast = useToast();

  return (
    <Button onClick={() => toast.success('Action successful!')}>
      Trigger Toast
    </Button>
  );
}`;
      default:
        return '';
    }
  };

  return (
    <div className={styles.appShell}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerBrand}>
          <div className={styles.logoBadge}>DS</div>
          <span className={styles.brandTitle}>UI Kit & Design System</span>
        </div>
        <div className={styles.headerActions}>
          <button type="button" className={styles.themeToggle} onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button type="button" className={styles.customizerToggle} onClick={() => setCustomizerOpen(true)} aria-label="Open Token Customizer">
            <Settings size={20} />
            <span>Customize Tokens</span>
          </button>
        </div>
      </header>

      {/* Main Layout container */}
      <div className={styles.layoutBody}>
        {/* Sidebar Nav */}
        <aside className={styles.sidebar}>
          <div className={styles.searchWrapper}>
            <Search className={styles.searchIcon} size={18} />
            <input
              type="text"
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          
          <div className={styles.sidebarNav}>
            <Sidebar
              items={filteredSidebarItems}
              onItemClick={handleSidebarItemClick}
              collapsible={false}
            />
          </div>
        </aside>

        {/* Content Panel */}
        <main className={styles.mainContent}>
          {activeTab === 'overview' && (
            <div className={`${styles.overviewSection} animate-fade-in`}>
              <h1 className={styles.sectionTitle}>Component Design System & UI Kit</h1>
              <p className={styles.sectionSubtitle}>
                A professional, portfolio-grade React component library built with TypeScript, SASS modules, and custom design tokens.
              </p>

              <div className={styles.overviewGrid}>
                <div className={styles.overviewCard}>
                  <div className={styles.cardIcon} style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary-color)' }}>
                    <Settings size={22} />
                  </div>
                  <h4>Design Token Architecture</h4>
                  <p>Centralized colors, spacing, borders, shadows, and fonts configured as CSS Variables mapped inside SCSS Modules for dynamic real-time customization.</p>
                </div>
                <div className={styles.overviewCard}>
                  <div className={styles.cardIcon} style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success-color)' }}>
                    <Keyboard size={22} />
                  </div>
                  <h4>Accessibility Checklist</h4>
                  <p>Fully compliant with WCAG 2.1 AA specifications. Supports keyboard focus rings, focus-trapped dialogs, and ARIA roles for screen-reader device optimization.</p>
                </div>
                <div className={styles.overviewCard}>
                  <div className={styles.cardIcon} style={{ backgroundColor: 'rgba(236, 72, 153, 0.1)', color: 'var(--secondary-color)' }}>
                    <Info size={22} />
                  </div>
                  <h4>Live Interactive Controls</h4>
                  <p>Interact with component states (loading, disabled, invalid) and responsive layouts (desktop, tablet, mobile viewports) directly inside the playground.</p>
                </div>
              </div>

              {/* Get Started */}
              <div className={styles.getStartedBlock}>
                <h3>Quick Start Installation</h3>
                <pre className={styles.codeSnippetBlock}>
                  <code>{`# Clone the repository
git clone https://github.com/developer/ui-kit-design-system.git

# Install packages
npm install

# Run Vite dev server showcase dashboard
npm run dev

# Run Storybook interface
npm run storybook`}</code>
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && <AnalyticsDashboard />}

          {/* Component Showcase Modules */}
          {activeTab !== 'overview' && activeTab !== 'analytics' && (
            <div className={styles.showcaseSection}>
              <div className={styles.showcaseHeader}>
                <div>
                  <div className={styles.breadcrumbsLabel}>
                    <span>Components</span> / <span>{activeSidebarItem?.category}</span>
                  </div>
                  <h1 className={styles.componentTitle}>{activeSidebarItem?.label}</h1>
                </div>
              </div>

              {/* Responsive Frame and Viewport Switcher */}
              <div className={styles.viewportControls}>
                <span className={styles.controlsLabel}>Responsive Preview:</span>
                <div className={styles.viewportButtons}>
                  <button
                    type="button"
                    className={`${styles.viewportBtn} ${viewportWidth === 'desktop' ? styles.viewportBtnActive : ''}`}
                    onClick={() => setViewportWidth('desktop')}
                    aria-label="Desktop view preview"
                  >
                    <Monitor size={16} />
                    <span>Desktop (100%)</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.viewportBtn} ${viewportWidth === 'tablet' ? styles.viewportBtnActive : ''}`}
                    onClick={() => setViewportWidth('tablet')}
                    aria-label="Tablet view preview"
                  >
                    <TabletIcon size={16} />
                    <span>Tablet (768px)</span>
                  </button>
                  <button
                    type="button"
                    className={`${styles.viewportBtn} ${viewportWidth === 'mobile' ? styles.viewportBtnActive : ''}`}
                    onClick={() => setViewportWidth('mobile')}
                    aria-label="Mobile view preview"
                  >
                    <Smartphone size={16} />
                    <span>Mobile (380px)</span>
                  </button>
                </div>
              </div>

              {/* Two Column Workspace (Preview Canvas & Knobs Panel) */}
              <div className={styles.workspaceGrid}>
                {/* Visual Canvas */}
                <div className={styles.canvasCol}>
                  <div className={`${styles.canvasFrame} ${styles[viewportWidth]}`}>
                    <div className={styles.canvasContent}>
                      {renderComponentDemo(activeTab, {
                        // Button
                        btnVariant, btnSize, btnLoading, btnDisabled, btnText,
                        // Input
                        inputLabel, inputPlaceholder, inputError, inputSuccess, inputDisabled, inputValue, setInputValue,
                        // Text Area
                        textLabel, textPlaceholder, textResize, textError, textDisabled, textValue, setTextValue,
                        // Checkbox
                        chkLabel, chkChecked, setChkChecked, chkIndeterminate, chkDisabled,
                        // Radio
                        radSelected, setRadSelected, radDisabled,
                        // Toggle
                        togLabel, togChecked, setTogChecked, togSize, togDisabled,
                        // Select
                        selVal, setSelVal, selDisabled, selError, selectOptions,
                        // Card
                        cardHover, cardOutline, cardTitle, cardDesc, cardBody,
                        // Badge
                        badgeVariant, badgeType, badgeSize, badgeText,
                        // Alert
                        alertVariant, alertTitle, alertBody, alertDismiss,
                        // Modal
                        modalOpen, setModalOpen, modalSize, modalTitle,
                        // Tooltip
                        toolPos, toolText,
                        // Tabs
                        tabsVariant, tabsOrient,
                        // Accordion
                        accMultiple,
                        // Pagination
                        pagPage, pagTotal, setPagPage,
                        // Table
                        tblStriped, tblBordered, tblHoverable,
                        // Loader
                        loadType, loadSize, skeVariant,
                        // Toast
                        toast
                      })}
                    </div>
                  </div>

                  {/* Code Snippet Drawer */}
                  <div className={styles.codeSnippetDrawer}>
                    <div className={styles.snippetHeader}>
                      <span className={styles.snippetTitle}>Component Markup (JSX/TSX)</span>
                      <button
                        type="button"
                        className={styles.copyCodeBtn}
                        onClick={() => copyToClipboard(getCodeSnippet())}
                      >
                        {copied ? <Check size={16} style={{ color: 'var(--success-color)' }} /> : <Copy size={16} />}
                        <span>Copy Code</span>
                      </button>
                    </div>
                    <pre className={styles.codeBlock}>
                      <code>{getCodeSnippet()}</code>
                    </pre>
                  </div>
                </div>

                {/* Knobs Panel */}
                <div className={styles.knobsCol}>
                  <h3 className={styles.knobsHeading}>Properties Playground</h3>
                  <div className={styles.knobsContent}>
                    {renderKnobs(activeTab, {
                      // Button
                      btnVariant, setBtnVariant, btnSize, setBtnSize, btnLoading, setBtnLoading, btnDisabled, setBtnDisabled, btnText, setBtnText,
                      // Input
                      inputLabel, setInputLabel, inputPlaceholder, setInputPlaceholder, inputError, setInputError, inputSuccess, setInputSuccess, inputDisabled, setInputDisabled,
                      // Text Area
                      textLabel, setTextLabel, textPlaceholder, setTextPlaceholder, textResize, setTextResize, textError, setTextError, textDisabled, setTextDisabled,
                      // Checkbox
                      chkLabel, setChkLabel, chkChecked, setChkChecked, chkIndeterminate, setChkIndeterminate, chkDisabled, setChkDisabled,
                      // Radio
                      radDisabled, setRadDisabled,
                      // Toggle
                      togLabel, setTogLabel, togChecked, setTogChecked, togSize, setTogSize, togDisabled, setTogDisabled,
                      // Select
                      selDisabled, setSelDisabled, selError, setSelError,
                      // Card
                      cardHover, setCardHover, cardOutline, setCardOutline, cardTitle, setCardTitle, cardDesc, setCardDesc, cardBody, setCardBody,
                      // Badge
                      badgeVariant, setBadgeVariant, badgeType, setBadgeType, badgeSize, setBadgeSize, badgeText, setBadgeText,
                      // Alert
                      alertVariant, setAlertVariant, alertTitle, setAlertTitle, alertBody, setAlertBody, alertDismiss, setAlertDismiss,
                      // Modal
                      modalSize, setModalSize, modalTitle, setModalTitle, setModalOpen,
                      // Tooltip
                      toolPos, setToolPos, toolText, setToolText,
                      // Tabs
                      tabsVariant, setTabsVariant, tabsOrient, setTabsOrient,
                      // Accordion
                      accMultiple, setAccMultiple,
                      // Pagination
                      pagTotal, setPagTotal,
                      // Table
                      tblStriped, setTblStriped, tblBordered, setTblBordered, tblHoverable, setTblHoverable,
                      // Loader
                      loadType, setLoadType, loadSize, setLoadSize, skeVariant, setSkeVariant
                    })}
                  </div>

                  {/* Accessibility Info Block */}
                  <div className={styles.a11yBlock}>
                    <div className={styles.a11yHeader}>
                      <Keyboard size={16} />
                      <span>Accessibility (WCAG AA)</span>
                    </div>
                    <p className={styles.a11yDesc}>{getA11yDescription(activeTab)}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Global Token Customizer Drawer */}
      <TokenCustomizer isOpen={customizerOpen} onClose={() => setCustomizerOpen(false)} />
    </div>
  );
};

// --- RENDER COMPONENT DEMO Canvas ---
function renderComponentDemo(tab: string, state: any) {
  switch (tab) {
    case 'button':
      return (
        <Button
          variant={state.btnVariant}
          size={state.btnSize}
          isLoading={state.btnLoading}
          disabled={state.btnDisabled}
        >
          {state.btnText}
        </Button>
      );

    case 'input':
      return (
        <Input
          label={state.inputLabel}
          placeholder={state.inputPlaceholder}
          error={state.inputError}
          success={state.inputSuccess}
          disabled={state.inputDisabled}
          value={state.inputValue}
          onChange={(e) => state.setInputValue(e.target.value)}
          fullWidth
        />
      );

    case 'textarea':
      return (
        <TextArea
          label={state.textLabel}
          placeholder={state.textPlaceholder}
          resize={state.textResize}
          error={state.textError}
          disabled={state.textDisabled}
          value={state.textValue}
          onChange={(e) => state.setTextValue(e.target.value)}
          fullWidth
        />
      );

    case 'checkbox':
      return (
        <Checkbox
          label={state.chkLabel}
          checked={state.chkChecked}
          indeterminate={state.chkIndeterminate}
          disabled={state.chkDisabled}
          onChange={(e) => state.setChkChecked(e.target.checked)}
        />
      );

    case 'radio':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Radio
            name="showcase-radio-group"
            value="option1"
            label="Option Alpha (Choice 1)"
            checked={state.radSelected === 'option1'}
            disabled={state.radDisabled}
            onChange={(e) => state.setRadSelected(e.target.value)}
          />
          <Radio
            name="showcase-radio-group"
            value="option2"
            label="Option Beta (Choice 2)"
            checked={state.radSelected === 'option2'}
            disabled={state.radDisabled}
            onChange={(e) => state.setRadSelected(e.target.value)}
          />
        </div>
      );

    case 'select':
      return (
        <Select
          label="Favorite Fruit"
          options={state.selectOptions}
          value={state.selVal}
          onChange={(val) => state.setSelVal(val)}
          disabled={state.selDisabled}
          error={state.selError}
          fullWidth
        />
      );

    case 'toggle':
      return (
        <Toggle
          label={state.togLabel}
          size={state.togSize}
          checked={state.togChecked}
          disabled={state.togDisabled}
          onChange={(e) => state.setTogChecked(e.target.checked)}
        />
      );

    case 'card':
      return (
        <Card hoverable={state.cardHover} outlined={state.cardOutline} style={{ maxWidth: '400px' }}>
          <Card.Header>
            <Card.Title>{state.cardTitle}</Card.Title>
            <Card.Description>{state.cardDesc}</Card.Description>
          </Card.Header>
          <Card.Body>
            <p>{state.cardBody}</p>
          </Card.Body>
          <Card.Footer>
            <Button variant="primary" size="sm">Explore</Button>
            <Button variant="ghost" size="sm">Dismiss</Button>
          </Card.Footer>
        </Card>
      );

    case 'badge':
      return (
        <Badge
          variant={state.badgeVariant}
          type={state.badgeType}
          size={state.badgeSize}
        >
          {state.badgeText}
        </Badge>
      );

    case 'alert':
      return (
        <Alert
          variant={state.alertVariant}
          title={state.alertTitle}
          onClose={state.alertDismiss ? () => state.toast.info('Alert closed!') : undefined}
          style={{ width: '100%' }}
        >
          {state.alertBody}
        </Alert>
      );

    case 'tooltip':
      return (
        <div style={{ padding: '40px 0', display: 'flex', justifyContent: 'center' }}>
          <Tooltip content={state.toolText} position={state.toolPos}>
            <Button variant="outline">Hover or Focus For Tooltip</Button>
          </Tooltip>
        </div>
      );

    case 'modal':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <Button variant="primary" onClick={() => state.setModalOpen(true)}>
            Open Dialog Modal
          </Button>

          <Modal
            isOpen={state.modalOpen}
            onClose={() => state.setModalOpen(false)}
            title={state.modalTitle}
            size={state.modalSize}
            footer={
              <>
                <Button variant="outline" onClick={() => state.setModalOpen(false)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => {
                  state.toast.success('Confirmed successfully!');
                  state.setModalOpen(false);
                }}>
                  Confirm Action
                </Button>
              </>
            }
          >
            <p style={{ margin: 0 }}>
              This is a standard modal dialog box. It implements accessibility focus trapping (using Shift+Tab loops)
              and dismisses cleanly when the user clicks the overlay or hits the **Escape** key on their keyboard.
            </p>
          </Modal>
        </div>
      );

    case 'navbar':
      const navLinks: NavBarLink[] = [
        { label: 'Overview', href: '#', active: true },
        { label: 'Products', href: '#' },
        { label: 'Support', href: '#' },
      ];
      return (
        <div style={{ width: '100%', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          <NavBar
            brandName="AppBranding"
            links={navLinks}
            rightActions={<Button variant="primary" size="sm">Get Started</Button>}
          />
        </div>
      );

    case 'sidebar':
      const sideItems: SidebarItem[] = [
        { id: 'h1', label: 'Inbox', category: 'Mail', active: true },
        { id: 'h2', label: 'Sent Mail', category: 'Mail' },
        { id: 'h3', label: 'Trash Bin', category: 'Mail' },
        { id: 'h4', label: 'Account Profile', category: 'Settings' },
      ];
      return (
        <div style={{ display: 'flex', height: '300px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', overflow: 'hidden', width: '100%' }}>
          <Sidebar
            items={sideItems}
            onItemClick={(item) => state.toast.info(`Clicked sidebar: ${item.label}`)}
            collapsible={true}
          />
          <div style={{ padding: '24px', flex: 1, backgroundColor: 'var(--bg-app)', color: 'var(--text-secondary)' }}>
            Main Workspace Area (Sidebar takes height constraint)
          </div>
        </div>
      );

    case 'tabs':
      const tabItems: TabItem[] = [
        { id: 'showtab1', label: 'Profile Settings', content: <p style={{ color: 'var(--text-secondary)' }}>Configure user profile, profile photo, credentials.</p> },
        { id: 'showtab2', label: 'Integrations', content: <p style={{ color: 'var(--text-secondary)' }}>Connect third-party channels (Slack, GitHub, Discord).</p> },
        { id: 'showtab3', label: 'Billing Settings', content: <p style={{ color: 'var(--text-secondary)' }}>View credit card profiles, invoices history, invoices downloads.</p> },
      ];
      return (
        <Tabs
          tabs={tabItems}
          variant={state.tabsVariant}
          orientation={state.tabsOrient}
        />
      );

    case 'accordion':
      const accItems: AccordionItem[] = [
        { id: 'aitem1', title: 'Why is SASS Modules used?', content: 'SASS Modules isolates component-specific styles locally, avoiding naming collisions while supporting design variables.' },
        { id: 'aitem2', title: 'What is WCAG AA Compliance?', content: 'WCAG compliance ensures code features proper keyboard navigation, text color contrasts (4.5:1 ratio), focus visual loops, and ARIA descriptors.' },
        { id: 'aitem3', title: 'Can I override colors dynamically?', content: 'Yes! The customizer drawer updates root variables like `--primary-color` live, scaling hover shades using HEX color maths.' },
      ];
      return (
        <Accordion
          items={accItems}
          allowMultiple={state.accMultiple}
        />
      );

    case 'breadcrumbs':
      const path: BreadcrumbItem[] = [
        { label: 'Home', href: '#' },
        { label: 'Admin Dashboard', href: '#' },
        { label: 'User Roles Configuration' },
      ];
      return (
        <Breadcrumbs
          items={path}
          onItemClick={(e, item) => {
            e.preventDefault();
            state.toast.info(`Navigated to: ${item.label}`);
          }}
        />
      );

    case 'pagination':
      return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Pagination
            currentPage={state.pagPage}
            totalPages={state.pagTotal}
            onPageChange={(page) => state.setPagPage(page)}
          />
        </div>
      );

    case 'table':
      const cols: TableColumn[] = [
        { key: 'name', header: 'Staff Name', sortable: true },
        { key: 'department', header: 'Department', sortable: true },
        { key: 'performance', header: 'Performance Rating' },
        {
          key: 'status',
          header: 'Status',
          render: (row) => (
            <Badge variant={row.status === 'Active' ? 'success' : 'neutral'} type="soft">
              {row.status}
            </Badge>
          ),
        },
      ];
      const tableData = [
        { id: 1, name: 'Pranil Belge', department: 'Core Engineering', performance: 'Exceeds Expectations', status: 'Active' },
        { id: 2, name: 'Jane Doe', department: 'Product Design', performance: 'Outstanding', status: 'Active' },
        { id: 3, name: 'Richard Smith', department: 'QA Auditing', performance: 'Meets Expectations', status: 'Suspended' },
      ];
      return (
        <Table
          columns={cols}
          data={tableData}
          striped={state.tblStriped}
          bordered={state.tblBordered}
          hoverable={state.tblHoverable}
        />
      );

    case 'loader':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center', width: '100%' }}>
          <Loader
            type={state.loadType}
            size={state.loadSize}
            variant={state.skeVariant}
            width="100%"
            height={state.skeVariant === 'circle' ? 60 : 32}
          />
        </div>
      );

    case 'toast':
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
          <Button variant="primary" onClick={() => state.toast.success('Successfully completed the operation!')}>
            Trigger Success Toast
          </Button>
          <Button variant="secondary" onClick={() => state.toast.info('Info notice: Server deploying...')}>
            Trigger Info Toast
          </Button>
          <Button variant="outline" onClick={() => state.toast.warning('Warning: Memory cache is 92% full.')}>
            Trigger Warning Toast
          </Button>
          <Button variant="danger" onClick={() => state.toast.error('Failure error: Network connection timeout.')}>
            Trigger Error Toast
          </Button>
        </div>
      );

    default:
      return null;
  }
}

// --- RENDER CONTROLS KNOBS PANEL ---
function renderKnobs(tab: string, state: any) {
  switch (tab) {
    case 'button':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Button Text</label>
            <input type="text" value={state.btnText} onChange={(e) => state.setBtnText(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Variant</label>
            <select value={state.btnVariant} onChange={(e: any) => state.setBtnVariant(e.target.value)} className={styles.knobSelect}>
              <option value="primary">primary</option>
              <option value="secondary">secondary</option>
              <option value="outline">outline</option>
              <option value="ghost">ghost</option>
              <option value="link">link</option>
              <option value="danger">danger</option>
            </select>
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Size</label>
            <select value={state.btnSize} onChange={(e: any) => state.setBtnSize(e.target.value)} className={styles.knobSelect}>
              <option value="sm">small (sm)</option>
              <option value="md">medium (md)</option>
              <option value="lg">large (lg)</option>
            </select>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-btn-load" checked={state.btnLoading} onChange={(e) => state.setBtnLoading(e.target.checked)} />
            <label htmlFor="k-btn-load">Loading state</label>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-btn-dis" checked={state.btnDisabled} onChange={(e) => state.setBtnDisabled(e.target.checked)} />
            <label htmlFor="k-btn-dis">Disabled state</label>
          </div>
        </>
      );

    case 'input':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Field Label</label>
            <input type="text" value={state.inputLabel} onChange={(e) => state.setInputLabel(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Placeholder</label>
            <input type="text" value={state.inputPlaceholder} onChange={(e) => state.setInputPlaceholder(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Error Message</label>
            <input type="text" value={state.inputError} onChange={(e) => state.setInputError(e.target.value)} className={styles.knobInput} placeholder="e.g. Username is required" />
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-inp-succ" checked={state.inputSuccess} onChange={(e) => state.setInputSuccess(e.target.checked)} />
            <label htmlFor="k-inp-succ">Success state (Green)</label>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-inp-dis" checked={state.inputDisabled} onChange={(e) => state.setInputDisabled(e.target.checked)} />
            <label htmlFor="k-inp-dis">Disabled input</label>
          </div>
        </>
      );

    case 'textarea':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Label</label>
            <input type="text" value={state.textLabel} onChange={(e) => state.setTextLabel(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Placeholder</label>
            <input type="text" value={state.textPlaceholder} onChange={(e) => state.setTextPlaceholder(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Resize Controls</label>
            <select value={state.textResize} onChange={(e: any) => state.setTextResize(e.target.value)} className={styles.knobSelect}>
              <option value="none">none</option>
              <option value="vertical">vertical</option>
              <option value="both">both</option>
            </select>
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Error Message</label>
            <input type="text" value={state.textError} onChange={(e) => state.setTextError(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-txt-dis" checked={state.textDisabled} onChange={(e) => state.setTextDisabled(e.target.checked)} />
            <label htmlFor="k-txt-dis">Disabled input</label>
          </div>
        </>
      );

    case 'checkbox':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Checkbox Label</label>
            <input type="text" value={state.chkLabel} onChange={(e) => state.setChkLabel(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-chk-chk" checked={state.chkChecked} onChange={(e) => state.setChkChecked(e.target.checked)} />
            <label htmlFor="k-chk-chk">Checked state</label>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-chk-ind" checked={state.chkIndeterminate} onChange={(e) => state.setChkIndeterminate(e.target.checked)} />
            <label htmlFor="k-chk-ind">Indeterminate state</label>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-chk-dis" checked={state.chkDisabled} onChange={(e) => state.setChkDisabled(e.target.checked)} />
            <label htmlFor="k-chk-dis">Disabled state</label>
          </div>
        </>
      );

    case 'radio':
      return (
        <>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-rad-dis" checked={state.radDisabled} onChange={(e) => state.setRadDisabled(e.target.checked)} />
            <label htmlFor="k-rad-dis">Disabled options</label>
          </div>
        </>
      );

    case 'select':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Error validation</label>
            <input type="text" value={state.selError} onChange={(e) => state.setSelError(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-sel-dis" checked={state.selDisabled} onChange={(e) => state.setSelDisabled(e.target.checked)} />
            <label htmlFor="k-sel-dis">Disabled select</label>
          </div>
        </>
      );

    case 'toggle':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Label</label>
            <input type="text" value={state.togLabel} onChange={(e) => state.setTogLabel(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Size</label>
            <select value={state.togSize} onChange={(e: any) => state.setTogSize(e.target.value)} className={styles.knobSelect}>
              <option value="sm">sm</option>
              <option value="md">md</option>
              <option value="lg">lg</option>
            </select>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-tog-dis" checked={state.togDisabled} onChange={(e) => state.setTogDisabled(e.target.checked)} />
            <label htmlFor="k-tog-dis">Disabled toggle</label>
          </div>
        </>
      );

    case 'card':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Card Title</label>
            <input type="text" value={state.cardTitle} onChange={(e) => state.setCardTitle(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Card Description</label>
            <input type="text" value={state.cardDesc} onChange={(e) => state.setCardDesc(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Body text</label>
            <textarea value={state.cardBody} onChange={(e) => state.setCardBody(e.target.value)} className={styles.knobInput} rows={3} style={{ fontFamily: 'inherit' }} />
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-crd-hov" checked={state.cardHover} onChange={(e) => state.setCardHover(e.target.checked)} />
            <label htmlFor="k-crd-hov">Hover effects (elevate)</label>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-crd-out" checked={state.cardOutline} onChange={(e) => state.setCardOutline(e.target.checked)} />
            <label htmlFor="k-crd-out">Show border bounds</label>
          </div>
        </>
      );

    case 'badge':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Badge Label</label>
            <input type="text" value={state.badgeText} onChange={(e) => state.setBadgeText(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Theme Variant</label>
            <select value={state.badgeVariant} onChange={(e: any) => state.setBadgeVariant(e.target.value)} className={styles.knobSelect}>
              <option value="primary">primary</option>
              <option value="secondary">secondary</option>
              <option value="neutral">neutral</option>
              <option value="success">success</option>
              <option value="warning">warning</option>
              <option value="danger">danger</option>
              <option value="info">info</option>
            </select>
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Style Type</label>
            <select value={state.badgeType} onChange={(e: any) => state.setBadgeType(e.target.value)} className={styles.knobSelect}>
              <option value="soft">soft (transparent)</option>
              <option value="solid">solid (fill)</option>
              <option value="outline">outline (bordered)</option>
            </select>
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Size</label>
            <select value={state.badgeSize} onChange={(e: any) => state.setBadgeSize(e.target.value)} className={styles.knobSelect}>
              <option value="sm">sm</option>
              <option value="md">md</option>
            </select>
          </div>
        </>
      );

    case 'alert':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Alert Title</label>
            <input type="text" value={state.alertTitle} onChange={(e) => state.setAlertTitle(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Description</label>
            <textarea value={state.alertBody} onChange={(e) => state.setAlertBody(e.target.value)} className={styles.knobInput} rows={2} style={{ fontFamily: 'inherit' }} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Semantic Type</label>
            <select value={state.alertVariant} onChange={(e: any) => state.setAlertVariant(e.target.value)} className={styles.knobSelect}>
              <option value="info">info (Blue)</option>
              <option value="success">success (Green)</option>
              <option value="warning">warning (Yellow)</option>
              <option value="danger">danger (Red)</option>
              <option value="neutral">neutral (Grey)</option>
            </select>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-alt-dis" checked={state.alertDismiss} onChange={(e) => state.setAlertDismiss(e.target.checked)} />
            <label htmlFor="k-alt-dis">Dismissible alert</label>
          </div>
        </>
      );

    case 'tooltip':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Tooltip Message</label>
            <input type="text" value={state.toolText} onChange={(e) => state.setToolText(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Position</label>
            <select value={state.toolPos} onChange={(e: any) => state.setToolPos(e.target.value)} className={styles.knobSelect}>
              <option value="top">top</option>
              <option value="bottom">bottom</option>
              <option value="left">left</option>
              <option value="right">right</option>
            </select>
          </div>
        </>
      );

    case 'modal':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Modal Title</label>
            <input type="text" value={state.modalTitle} onChange={(e) => state.setModalTitle(e.target.value)} className={styles.knobInput} />
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Sizes</label>
            <select value={state.modalSize} onChange={(e: any) => state.setModalSize(e.target.value)} className={styles.knobSelect}>
              <option value="sm">small (sm)</option>
              <option value="md">medium (md)</option>
              <option value="lg">large (lg)</option>
              <option value="full">full screen</option>
            </select>
          </div>
          <div style={{ marginTop: '12px' }}>
            <Button variant="primary" onClick={() => state.setModalOpen(true)} style={{ width: '100%' }}>
              Launch Dialog Canvas
            </Button>
          </div>
        </>
      );

    case 'tabs':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Styling Variant</label>
            <select value={state.tabsVariant} onChange={(e: any) => state.setTabsVariant(e.target.value)} className={styles.knobSelect}>
              <option value="underline">underline</option>
              <option value="pills">pills</option>
            </select>
          </div>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Orientation</label>
            <select value={state.tabsOrient} onChange={(e: any) => state.setTabsOrient(e.target.value)} className={styles.knobSelect}>
              <option value="horizontal">horizontal</option>
              <option value="vertical">vertical</option>
            </select>
          </div>
        </>
      );

    case 'accordion':
      return (
        <>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-acc-mult" checked={state.accMultiple} onChange={(e) => state.setAccMultiple(e.target.checked)} />
            <label htmlFor="k-acc-mult">Allow multiple panels open</label>
          </div>
        </>
      );

    case 'pagination':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Total Pages count</label>
            <input type="number" min="1" max="50" value={state.pagTotal} onChange={(e) => state.setPagTotal(Math.max(1, parseInt(e.target.value, 10) || 1))} className={styles.knobInput} />
          </div>
        </>
      );

    case 'table':
      return (
        <>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-tbl-str" checked={state.tblStriped} onChange={(e) => state.setTblStriped(e.target.checked)} />
            <label htmlFor="k-tbl-str">Striped alternate rows</label>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-tbl-bor" checked={state.tblBordered} onChange={(e) => state.setTblBordered(e.target.checked)} />
            <label htmlFor="k-tbl-bor">Show border bounds</label>
          </div>
          <div className={styles.knobToggle}>
            <input type="checkbox" id="k-tbl-hov" checked={state.tblHoverable} onChange={(e) => state.setTblHoverable(e.target.checked)} />
            <label htmlFor="k-tbl-hov">Row Hover effects</label>
          </div>
        </>
      );

    case 'loader':
      return (
        <>
          <div className={styles.knobItem}>
            <label className={styles.knobLabel}>Loader Type</label>
            <select value={state.loadType} onChange={(e: any) => state.setLoadType(e.target.value)} className={styles.knobSelect}>
              <option value="spinner">Circular spinner</option>
              <option value="bar">Progress line bar</option>
              <option value="skeleton">Skeleton waves</option>
            </select>
          </div>
          {state.loadType !== 'skeleton' && (
            <div className={styles.knobItem}>
              <label className={styles.knobLabel}>Size scale</label>
              <select value={state.loadSize} onChange={(e: any) => state.setLoadSize(e.target.value)} className={styles.knobSelect}>
                <option value="sm">sm</option>
                <option value="md">md</option>
                <option value="lg">lg</option>
              </select>
            </div>
          )}
          {state.loadType === 'skeleton' && (
            <div className={styles.knobItem}>
              <label className={styles.knobLabel}>Skeleton Shape</label>
              <select value={state.skeVariant} onChange={(e: any) => state.setSkeVariant(e.target.value)} className={styles.knobSelect}>
                <option value="rect">Rectangle (Card/Body)</option>
                <option value="text">Text wave (Sentences)</option>
                <option value="circle">Circle (Avatar/Button)</option>
              </select>
            </div>
          )}
        </>
      );

    case 'toast':
      return (
        <p className={styles.knobMessage}>
          Toasts are overlay notifications managed by **ToastProvider** context API. Click any button in the canvas to trigger live toasts.
        </p>
      );

    default:
      return null;
  }
}

// --- ACCESSIBILITY GUIDELINE DEFINITIONS ---
function getA11yDescription(tab: string): string {
  switch (tab) {
    case 'button':
      return 'Utilizes semantic <button> tags with role="button". Focus states are outline-offset scaled to keep focus indicators crisp and highly visible.';
    case 'input':
      return 'Supports programmatic HTML associations linking <label> to <input> fields. Invalid validation states inject aria-invalid and link descriptions using aria-describedby.';
    case 'textarea':
      return 'Semantic HTML structure. Screen-readers read character length descriptions dynamically if configured. Focus indicators loop cleanly.';
    case 'checkbox':
      return 'Operates custom check SVGs using hidden input boxes to support standard Keyboard spacebar toggles and indeterminate ARIA values.';
    case 'radio':
      return 'Features keyboard navigation. Users can toggle options inside a radiogroup block using standard Arrow keys. Selection updates checked state.';
    case 'select':
      return 'Fully custom listbox. Trigger uses aria-haspopup="listbox" and aria-expanded. ArrowDown/Up handles list scrolling focus, ESC closes menu, Enter triggers values.';
    case 'toggle':
      return 'Implements role="switch" configuration instead of normal checkbox descriptors, announcing active true/false status to screen readers.';
    case 'card':
      return 'Features article tags for content organization. Cards do not capture keyboard tabs unless they contain active links or action button tags inside.';
    case 'badge':
      return 'Badges represent passive status labels. They should not be used as clickable actions; use Buttons with outline variants instead.';
    case 'alert':
      return 'Alert banners use role="alert" to instantly prompt screen readers. Close cross button implements aria-label="Dismiss alert" to explain the action.';
    case 'tooltip':
      return 'Tooltip anchors use aria-describedby to link trigger button to tooltip text. Hovering or focusing trigger element immediately prompts overlay.';
    case 'modal':
      return 'Focus traps the browser! Tabbing wraps elements inside the modal frame and does not bleed out to document headers. Escape key triggers onClose.';
    case 'navbar':
      return 'Encapsulated inside a semantic <nav> block with clean list element bindings to help assistive tech identify structural menus.';
    case 'sidebar':
      return 'Collapsible tags announce aria-expanded="false" when closed. Selected items maintain aria-selected="true" for clear menu focus.';
    case 'tabs':
      return 'Implements tablist specs. Left/Right or Up/Down arrows scroll tab choices dynamically, focusing selection. Panel panels use aria-labelledby.';
    case 'accordion':
      return 'Triggers operate toggle buttons containing aria-expanded and aria-controls linking the headers to corresponding body panel regions.';
    case 'breadcrumbs':
      return 'Uses semantic nav wraps with aria-label="Breadcrumb". The final path item is formatted as passive text containing aria-current="page".';
    case 'pagination':
      return 'Page buttons maintain aria-label="Go to page X" descriptions to help assistive devices announce target locations before click actions.';
    case 'table':
      return 'Semantic standard table markup. Sortable columns headers prompt aria-sort="ascending/descending" indicators for accessibility.';
    case 'loader':
      return 'Loader nodes use role="status" and contain aria-label="Loading placeholder..." to announce async loading periods to screen readers.';
    case 'toast':
      return 'Toast queues use role="status" to announce text notices politely. Dismiss buttons include screen reader labels for direct access.';
    default:
      return '';
  }
}

export default ShowcaseDashboard;
