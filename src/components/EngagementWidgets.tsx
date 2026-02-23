import NewsletterPopup from "./NewsletterPopup";
import LiveChatWidget from "./LiveChatWidget";
import ExitIntentPopup from "./ExitIntentPopup";
import SocialProofNotifications from "./SocialProofNotifications";

/**
 * EngagementWidgets - Collection of engagement features
 * Add this component to your app layout to enable all engagement features
 */
const EngagementWidgets = () => {
  return (
    <>
      {/* Newsletter popup - Shows after 15 seconds */}
      <NewsletterPopup />
      
      {/* Live chat widget - Floating button bottom right */}
      <LiveChatWidget />
      
      {/* Exit intent popup - Shows when mouse leaves viewport */}
      <ExitIntentPopup />
      
      {/* Social proof notifications - Shows activity bottom left */}
      <SocialProofNotifications />
    </>
  );
};

export default EngagementWidgets;
