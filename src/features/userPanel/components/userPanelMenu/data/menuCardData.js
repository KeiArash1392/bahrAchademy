import lines3Icon from "../../../assets/menu/3lines/3lines.png";
import selectedLines3Icon from "../../../assets/menu/3lines/green3Lines.png";
import userIcon from "../../../assets/menu/user/user.png";
import selectedUserIcon from "../../../assets/menu/user/greenUser.png";
import bookIcon from "../../../assets/menu/book/book.png";
import selectedBookIcon from "../../../assets/menu/book/selectedBook.png";
import saveIcon from "../../../assets/menu/save/save.png"
import selectedSaveIcon from "../../../assets/menu/save/greenSave.png"
import cardIcon from "../../../assets/menu/card/card.png"
import selectedCardIcon from "../../../assets/menu/card/selectedCard.png"
import commentIcon from "../../../assets/menu/comment/comment.png"
import selectedCommentIcon from "../../../assets/menu/comment/selectedComment.png"

const menuCardList = [
  {
    title: "داشبورد",
    icon: lines3Icon,
    selectedIcon: selectedLines3Icon,
    to: "/dashboard",
  },
  {
    title: "مشخصات کاربری",
    icon: userIcon,
    selectedIcon: selectedUserIcon,
    to: "/userDetails",
  },
  {
    title: "دوره های من",
    icon: bookIcon,
    selectedIcon: selectedBookIcon,
    to: "/myCourses",
  },
  {
    title: "دوره های رزو شده",
    icon: saveIcon,
    selectedIcon: selectedSaveIcon,
    to: "/myReserveCourses",
  },
  {
    title: "پرداختی های من",
    icon: cardIcon,
    selectedIcon: selectedCardIcon,
    to: "/myPayments",
  },
  {
    title: "دیدگاه های من در دوره ها",
    icon: commentIcon,
    selectedIcon: selectedCommentIcon,
    to: "/myCourseComments",
  },
  {
    title: "دیدگاه های من در اخبار",
    icon: commentIcon,
    selectedIcon: selectedCommentIcon,
    to: "/myNewsComments",
  },
];

export default menuCardList;
