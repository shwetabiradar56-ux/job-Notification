import TopBar from './TopBar';
import ContextHeader from './ContextHeader';
import Workspace from './Workspace';
import SecondaryPanel from './SecondaryPanel';
import ProofFooter from './ProofFooter';
import './Layout.css';

/**
 * Layout Component - Premium SaaS Design System
 * 
 * Global layout structure:
 * [Top Bar] → [Context Header] → [Primary Workspace (70%)] + [Secondary Panel (30%)] → [Proof Footer]
 */
export default function Layout({
  children,
  topBarProps,
  contextHeaderProps,
  secondaryPanelContent,
  proofFooterProps
}) {
  return (
    <div className="layout">
      <TopBar {...topBarProps} />
      
      <ContextHeader {...contextHeaderProps} />
      
      <div className="layout-content">
        <Workspace>
          {children}
        </Workspace>
        
        {secondaryPanelContent && (
          <SecondaryPanel>
            {secondaryPanelContent}
          </SecondaryPanel>
        )}
      </div>
      
      <ProofFooter {...proofFooterProps} />
    </div>
  );
}
