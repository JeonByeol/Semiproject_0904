/** "29,900원" -> 29900 */
const toNumber = (v) =>
  typeof v === "number"
    ? v
    : Number(String(v ?? "").replace(/[^\d.-]/g, "") || 0);

// 홈페이지에서 물건의 개수를 변경 시키거나 다른 물건의 가격을 계산하기 위해
// 문자열 상태인 price를 정수로 형 변환 시켜주는 toNumber 컴포넌트를 생성

/** 29900 -> "29,900원" */
const toKRW = (n) => toNumber(n).toLocaleString("ko-KR") + "원";
// 위에 toNumber 컴포넌트를 이용하여 계산을 마친 결과값을 홈페이지에서 문제없이 가격을 표기하기 위해
// 문자열로 다시 형변환 시켜주기 위한 toKRW 컴포넌트 생성

const getOriginalPrice = (product) => toNumber(product.price); // 정가 (배송비 등 추가된 가격)

const getDiscountRate = (product) => 4; // 할인율 => 나중에 사용 예정

// 상품 가격(product.price)에 할인율을 적용합니다.
const getDiscountedPrice = (product) => {
  const original = getOriginalPrice(product);
  const rate = getDiscountRate(product);
  return original * (1 - rate / 100);
};

// 10원 단위 절삭 (100원 단위로 내림 처리)
const getFinalPrice = (product) => {
  const discounted = getDiscountedPrice(product);
  return Math.floor(discounted / 100) * 100;
};

export {
  toKRW,
  toNumber,
  getOriginalPrice,
  getDiscountedPrice,
  getFinalPrice,
  getDiscountRate,
};
