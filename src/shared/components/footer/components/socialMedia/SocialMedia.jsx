import whatsappLogo from "./assets/whatsapp.png";
import telegramLogo from "./assets/telegram.png";
import twitterLogo from "./assets/twitter.png";
import facebookLogo from "./assets/facebook.png";
import instagramLogo from "./assets/instagram.png";

const SocialMedia = ({ darkLogo = true }) => {
  return (
    <div className="w-fit h-fit flex gap-6">
      <img
        src={instagramLogo}
        className={`w-4.5 h-4.5 dark:brightness-100 ${darkLogo && "brightness-0"}`}
      />
      <img
        src={facebookLogo}
        className={`w-4.5 h-4.5 dark:brightness-100 ${darkLogo && "brightness-0"}`}
      />
      <img
        src={twitterLogo}
        className={`w-4.5 h-4.5 dark:brightness-100 ${darkLogo && "brightness-0"}`}
      />
      <img
        src={telegramLogo}
        className={`w-4.5 h-4.5 dark:brightness-100 ${darkLogo && "brightness-0"}`}
      />
      <img
        src={whatsappLogo}
        className={`w-4.5 h-4.5 dark:brightness-100 ${darkLogo && "brightness-0"}`}
      />
    </div>
  );
};

export default SocialMedia;
