// 이미지 파일 위치 : public/events/ , 경로 : "/events/파일명.jpg"

//이벤트 페이지에서 호출해서 불러온 데이터
export const events = [
  {
    id: "E20250901", //EventId
    slug: "fall-new-collection",
    title: "가을 뉴 컬렉션 런칭 기념",
    summary: "신상 최대 20% + 무료배송",
    startDate: "2025-09-01",
    endDate: "2025-09-30",
    thumb: "/events/fall1.png",
    hero: "/events/fall2.png",
  },
  {
    id: "E20250830",
    slug: "member-week",
    title: "MEMBER WEEK",
    summary: "실버 5% / 골드 10% / 플래티넘 15% 추가",
    startDate: "2025-08-30",
    endDate: "2025-09-15",
    thumb: "/events/member-week1.png",
    hero: "/events/member-week2.png",
  },
  {
    id: "E20250820",
    slug: "late-summer-clearance",
    title: "라스트 서머 클리어런스",
    summary: "여름 시즌오프 최대 70%",
    startDate: "2025-08-01",
    endDate: "2025-08-20",
    thumb: "/events/summer1.png",
    hero: "/events/summer2.png",
  },
  {
    id: "E20250910",
    slug: "mid-sept-surprise",
    title: "9월 중순 깜짝특가",
    summary: "단 10일, 한정 수량 특가",
    startDate: "2025-09-10",
    endDate: "2025-09-20",
    thumb: "/events/sup1.png",
    hero: "/events/sup2.png",
  },
];

/** 오늘 날짜(YYYY-MM-DD) 만들기 */
const todayStr = () => new Date().toISOString().slice(0, 10);

/** 이벤트 상태: "예정" / "진행중" / "종료" */
export const getEventStatus = (ev, now = todayStr()) => {
  // 문자열 비교만 사용 (YYYY-MM-DD 형태라 단순 비교가 잘 맞음)
  if (now < ev.startDate) return "예정";
  if (now > ev.endDate) return "종료";
  return "진행중";
};

/** 표시용 기간: "YYYY.MM.DD ~ MM.DD" */
export const formatPeriod = (ev) => {
  const [sy, sm, sd] = ev.startDate.split("-");
  const [, em, ed] = ev.endDate.split("-");
  return `${sy}.${sm}.${sd} ~ ${em}.${ed}`;
};
