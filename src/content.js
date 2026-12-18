export const content = {
  brand: {
    name: '구독 알리미',
  },
  nav: [
    { label: '진단 소개', href: '#hero' },
    { label: '진단 미리보기', href: '#diagnostic' },
    { label: '진단 결과', href: '#result' },
    { label: '구독 알리미', href: '#about' },
    { label: '자주 묻는 질문', href: '#faq' },
  ],
  hero: {
    id: 'hero',
    title: '내 구독료는\n내가 챙긴다',
    description: '결제일부터 놓친 비용까지,\n구독을 스마트하게 관리하세요.',
    button: '놓친 구독료 진단하기',
  },
  diagnostic: {
    id: 'diagnostic',
    title: '나도 모르게 더 낸 구독료, 얼마일까요?',
    description: '구독료와 놓친 결제 횟수를 입력해 예상 추가 결제액을 확인해보세요.',
    fields: [
      { label: '월 구독료', placeholder: '예: 10,900원' },
      { label: '놓친 결제 횟수', placeholder: '예: 2회' },
    ],
    button: '예상 금액 확인하기',
  },
  result: {
    id: 'result',
    title: '놓친 구독료를 확인해보세요',
    items: [
      { label: '월 구독료', value: '{입력한 월 구독료}' },
      { label: '놓친 결제 횟수', value: '{입력한 횟수}' },
      { label: '예상 추가 결제액', value: '{월 구독료 × 놓친 결제 횟수}' },
    ],
    notice: '입력한 값을 바탕으로 계산한 시뮬레이션 결과예요. 실제 결제 내역과 다를 수 있어요.',
    button: '결과 공유하기',
  },
  about: {
    id: 'about',
    title: '다음 결제일은 미리 챙기세요',
    description: '구독 내역을 한눈에 확인하고, 결제일 전에 알림을 받아보세요.',
    cards: [
      {
        title: '구독 내역 확인',
        description: '카드 결제 내역과 구독 정보를 매칭해 확인할 수 있어요.',
      },
      {
        title: '한눈에 관리',
        description: '서비스명과 월 구독료 등 구독 정보를 모아볼 수 있어요.',
      },
      {
        title: '결제일 알림',
        description: '결제 예정일 3일 전부터 하루 간격으로 알림을 보내드려요.',
      },
    ],
  },
  faq: {
    id: 'faq',
    title: '자주 묻는 질문',
    items: [
      {
        question: '구독 알리미는 어떤 서비스인가요?',
        answer: '구독 결제일과 구독 내역을 한곳에서 확인하고 결제 예정일 전에 알림을 받을 수 있는 서비스예요.',
      },
      {
        question: '놓친 구독료 진단은 실제 결제 내역을 계산하나요?',
        answer: '아직 실제 결제 내역을 연동하지 않으며, 입력한 값을 바탕으로 예상 금액을 확인하는 시뮬레이션이에요.',
      },
      {
        question: '결제일 알림은 언제 받아볼 수 있나요?',
        answer: '결제 예정일 3일 전부터 하루 간격으로 알림을 보내드릴 예정이에요.',
      },
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '출시 알림 신청',
    title: '구독 알리미를 가장 먼저 만나보세요',
    description: '출시 소식과 함께 구독 관리에 도움이 되는 안내를 보내드릴게요.',
    emailLabel: '이메일',
    emailPlaceholder: 'example@email.com',
    button: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료됐어요.',
    duplicate: '이미 등록된 이메일이에요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  cta: {
    id: 'cta',
    title: '놓치기 전에, 내 구독료부터 확인해보세요',
    description: '간단한 시뮬레이션으로 놓친 구독료를 확인해보세요.',
    button: '놓친 구독료 진단하기',
  },
}
