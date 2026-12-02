/* ==========================================================================
   COWELL SOLUTION — Light Edition v3
   main.js
   - KR/EN i18n dictionary + setLang / toggleLang
   - Mobile menu (hamburger) toggle, auto-close on navigation
   - Track-record category filter
   - Contact form (Formspree endpoint if configured, else mailto)
   - Careers: pre-filled mailto and "apply via form" hand-off
   ========================================================================== */
(function () {
  'use strict';

  /* Set this to a Formspree endpoint (https://formspree.io/f/xxxx) to receive
     the contact form by email without opening a mail client. */
  var FORMSPREE_ENDPOINT = '';

  var MAIL_TO = 'jhlee@co-well.co.kr';
  var PHONE = '+821096471541';
  var STORAGE_KEY = 'cowell-lang';

  /* ------------------------------------------------------------------------
     i18n
     ------------------------------------------------------------------------ */
  var i18n = {
    ko: {
      /* navigation */
      nav_solutions: '핵심 사업',
      nav_track: '수행 이력',
      nav_team: '전문가 그룹',
      nav_careers: '인재채용',
      nav_contact: '문의하기',

      /* hero */
      hero_badge: 'Trusted Platform & Security Systems',
      hero_title: '검증된 플랫폼 아키텍처로<br /><span class="text-brand-gradient">신뢰할 수 있는 시스템의 기준</span>을 세웁니다.',
      hero_desc: '모바일결제·교통 플랫폼, IoT 원격관제(RMS), 통신사 제휴 부가서비스(TSM·RAMS), 보안 인증 인프라까지 — 대형 엔터프라이즈 시스템을 함께 설계하고 운영해 온 핵심 전문가 그룹, 주식회사 코웰솔루션입니다.',
      hero_cta_primary: '프로젝트 상담 문의',
      hero_cta_secondary: '핵심 사업 영역 보기',
      hub_1: '모바일결제·교통',
      hub_2: 'IoT 관제·SI/SM',
      hub_3: '통신사 제휴',
      hub_4: '보안 인증 인프라',
      hub_footer: '12+년 실전 검증 원팀 아키텍처',
      stat_1: '통신·교통·보안 플랫폼 총괄 수행',
      stat_2: '제안·설계·개발·운영(SM) 일괄 대응',
      stat_3: '결제·IoT·통신제휴·보안인증 전문',
      stat_4: '실전 검증된 핵심 엔지니어 그룹',

      /* solutions */
      sol_heading: '4대 핵심 사업 영역',
      sol_sub: '현장에서 검증된 아키텍처와 안정적인 운영 노하우를 바탕으로 고객사의 핵심 비즈니스 플랫폼을 구축합니다.',
      p1_title: '모바일결제 교통 플랫폼',
      p1_desc: 'HCE(Host Card Emulation) 기반 모바일 교통카드 및 결제 서비스부터 통합 모바일 월렛, 복합결제(결제·쿠폰·멤버십 연계) 시스템까지 엔드투엔드 플랫폼을 설계·구축합니다.',
      p1_b1: 'HCE 기반 모바일 교통·결제 플랫폼 구축 및 고도화',
      p1_b2: '통합 모바일 월렛 및 복합결제·프로모션 연계 아키텍처',
      p1_b3: 'VAN/PG 및 가맹점 POS 결제 연동 표준화',
      p2_title: 'IoT 원격관제 및 엔터프라이즈 SI/SM',
      p2_desc: '현장 단말의 상태를 실시간으로 수집·진단·제어하는 IoT 원격 모니터링 시스템(RMS)과 금융·공공기관 맞춤형 엔터프라이즈 시스템 통합(SI) 및 안정적 유지보수(SM)를 제공합니다.',
      p2_b1: 'IoT 원격 모니터링 시스템(RMS) 구축 (대표 사례: AED용 RMS 구축)',
      p2_b2: '단말 상태 실시간 감지·장애 알림 및 원격 관리 대시보드',
      p2_b3: '엔터프라이즈 시스템 통합(SI) 및 무중단 운영·유지보수(SM)',
      p3_title: '통신사 제휴 부가서비스 플랫폼',
      p3_desc: '이동통신사 USIM 및 모바일 생태계와 연계되는 제휴 부가서비스 핵심 플랫폼(TSM, RAMS)을 설계·개발하고, 다수의 제휴 서비스 연동을 안정적으로 운영합니다.',
      p3_b1: '통신사 USIM 기반 제휴 부가서비스 TSM / RAMS 구축',
      p3_b2: '제휴사(금융·교통·멤버십) 시스템 간 보안 인터페이스 연동',
      p3_b3: '대용량 트래픽 처리 및 장기 상용 서비스 운영 최적화',
      p4_title: '보안 인증 인프라',
      p4_desc: '금융·교통·통신 환경에서 요구되는 최고 수준의 보안 신뢰성을 보장하기 위해 SCMS, 인증시스템, 키관리(KMS)·HSM 및 원격 발급(OTA) 인프라를 구축합니다.',
      p4_b1: 'SCMS(보안 인증서 관리), 통합 인증시스템 및 OTA 인프라',
      p4_b2: '금융권 키관리·키발급 시스템 및 HSM 암호화 모듈 연계',
      p4_b3: '스마트카드 발급(COS/Applet) 및 보안토큰 인증 체계 컨설팅',

      /* track record */
      tr_heading: '주요 수행 이력',
      tr_sub: '핵심 구성원들이 국내 주요 통신사·교통카드 사업자·금융권·공공기관과 함께 수행해 온 대표 프로젝트 레퍼런스입니다. (비밀유지 준수를 위해 텍스트 기반으로 표기합니다.)',
      f_all: '전체',
      f_payment: '결제·교통',
      f_iot: 'IoT·SI',
      f_telecom: '통신사 제휴',
      f_security: '보안·인증',
      tag_payment: '모바일결제·교통',
      tag_iot: 'IoT 원격관제',
      tag_telecom: '통신사 제휴',
      tag_security: '보안·인증',
      tag_si: '공공·금융 SI',
      r1_title: 'HCE 기반 모바일 교통·결제 플랫폼 구축 및 운영',
      r1_desc: '주요 교통카드 사업자 대상 HCE 기반 모바일 서비스(모바일 투어카드, 기업용 비즈페이, 모바일 페이 등)의 설계·개발 및 장기 유지보수 수행.',
      r2_title: '통신사 통합 모바일 월렛 및 복합결제 시스템 구축',
      r2_desc: '대형 통신사 통합 월렛 서비스 PMO 및 복합결제(결제·쿠폰·멤버십·프로모션) 아키텍처 설계, 가맹점 POS·VAN/PG 연동 시스템 구축 및 운영.',
      r3_title: 'IoT 원격 모니터링 시스템(RMS) 구축',
      r3_desc: '대표 사례: AED(자동심장충격기)용 IoT 원격 모니터링 시스템(RMS) 구축. 장비 배터리·패드 상태 실시간 원격 관제, 장애 알림 및 통합 관리 플랫폼 구현.',
      r4_title: '통신사 제휴 부가서비스 플랫폼(TSM·RAMS) 구축',
      r4_desc: '국내 주요 이동통신사 USIM 기반 제휴 부가서비스용 TSM 및 RAMS 시스템 설계·개발·운영, 다수 제휴사 연동 프로토콜 표준화 수행.',
      r5_title: 'SCMS · 인증시스템 및 모바일 OTA 인프라 구축',
      r5_desc: '보안 인증서 관리(SCMS), 통합 인증시스템, 모바일 카드 원격 발급·관리(OTA) 플랫폼의 아키텍처 설계, 개발 및 무중단 유지보수 수행.',
      r6_title: '공공 바우처카드 연계 체계 및 금융 키관리(KMS) 개선',
      r6_desc: '공공기관 차세대 바우처카드 제작·배송 정보연계 시스템 총괄 PM, 금융결제 인프라 키관리·키발급 S/W 개선 및 보안토큰 인증시스템 구축.',
      r7_title: '금융권 스마트카드 COS · 대형 발급 시스템 및 글로벌 EMV 컨설팅',
      r7_desc: '주요 시중은행·카드사 대상 스마트카드 운영체제(COS), 금융IC·전자화폐 Applet, 대형 카드발급 시스템(HSM/SCMS) 및 대기업 모바일 사원증·해외 은행 EMV 도입 컨설팅 수행.',

      /* team */
      team_heading: '오랜 시간 호흡을 맞춰온<br />검증된 시스템 전문가 그룹',
      team_desc: '코웰솔루션은 특정 개인에 의존하는 조직이 아닙니다. 지난 10여 년간 대형 통신사·교통카드·금융 보안 프로젝트를 함께 설계하고 성공적으로 완수해 온 핵심 PM, 아키텍트, 시니어 엔지니어들이 하나의 팀(One-Team)으로 뭉쳤습니다.',
      team_note: '신설 법인의 민첩한 의사결정과 대기업급 엔터프라이즈 프로젝트 수행 역량을 동시에 제공합니다.',
      t1_title: '도메인 특화 시스템 설계',
      t1_desc: '제안 단계의 기술 컨설팅부터 보안 규격 정의, 대용량 트래픽을 고려한 서버·DB 아키텍처 설계까지 직접 주도합니다.',
      t2_title: '검증된 PM/PMO 리스크 관리',
      t2_desc: 'CMMI 프로세스 기반의 체계적인 일정·품질 관리와 고객사 실무진과의 긴밀한 소통으로 납기와 완성도를 지킵니다.',
      t3_title: '금융·통신급 보안 내재화',
      t3_desc: '암호화(HSM/KMS), 인증서(SCMS), 원격관리(OTA) 등 까다로운 금융·공공 보안 인증 요건을 완벽히 이해하고 구현합니다.',
      t4_title: '책임감 있는 장기 유지보수',
      t4_desc: '구축 이후 장애 대응, 기능 고도화, 외부 제휴사 연동 확장까지 시스템을 가장 잘 아는 개발진이 끝까지 책임집니다.',

      /* careers */
      careers_badge: '상시 채용',
      careers_heading: '대형 플랫폼을 함께 만드는<br /><span class="text-brand-gradient">원팀(One-Team)</span>에 합류하세요',
      careers_desc: '모바일결제·IoT·통신·보안 분야의 핵심 인재를 상시 영입합니다. 코웰솔루션은 통신사·교통카드·금융·공공기관의 대형 엔터프라이즈 시스템을 설계·구축·운영해 온 전문가 그룹입니다. 직급보다 역할과 기술로 이야기하는 원팀 문화에서, 실전 프로젝트의 처음부터 끝까지 경험하며 성장할 수 있습니다.',
      careers_process_label: '채용 절차',
      careers_process: '지원 → 서류 검토 → 인터뷰 → 처우 협의',
      careers_culture_heading: '원팀으로 일하는 방식',
      careers_cta_note: '이력서·포트폴리오와 함께 관심 포지션을 알려주세요. 상시 접수합니다.',
      careers_cta_email: '이메일로 지원하기',
      careers_cta_form: '문의 폼으로 지원하기',
      careers_apply: '지원 문의',
      role1_title: '백엔드·플랫폼 아키텍트',
      role1_desc: '모바일결제·교통 플랫폼의 대용량 트랜잭션과 정산·연동 구조를 설계하고, 운영까지 책임집니다.',
      role1_b1: 'Java·Spring 기반 결제·교통 시스템 설계 및 개발',
      role1_b2: 'VAN/PG·가맹점 POS 등 외부 시스템 연동 아키텍처',
      role1_b3: '대용량 트래픽·성능 튜닝·장애 대응',
      role1_pref: '우대: 금융·교통 결제 도메인 경험',
      role2_title: '보안·인증 시스템 엔지니어',
      role2_desc: 'PKI·KMS·HSM·OTA 기반 인증 인프라를 구축하고, 무중단 운영으로 신뢰를 지킵니다.',
      role2_b1: 'SCMS·인증서·키관리(KMS/HSM) 시스템 개발',
      role2_b2: 'USIM·스마트카드 기반 OTA 발급 시스템',
      role2_b3: '금융·공공 보안 요구사항 분석과 구현',
      role2_pref: '우대: 금융·공공 보안 인증 사업 수행 경험',
      role3_title: 'IoT·임베디드/관제 엔지니어',
      role3_desc: '현장 단말과 관제 서버를 잇는 원격 모니터링(RMS) 플랫폼을 만들고 운영합니다.',
      role3_b1: 'IoT 원격 모니터링(RMS) 단말–서버 연동 개발',
      role3_b2: '디바이스 상태 수집·장애 알림·원격 제어 기능 구현',
      role3_b3: '임베디드 펌웨어와 통신 프로토콜 이해',
      role3_pref: '우대: 의료·산업 디바이스 연동 경험',
      role4_title: 'PM / PMO · 기술영업',
      role4_desc: '금융·통신·공공 SI 프로젝트를 이끌고, 고객의 기술 과제를 제안과 실행으로 연결합니다.',
      role4_b1: '공공·금융·통신 SI 프로젝트 PM/PMO 수행',
      role4_b2: '제안서·기술 컨설팅과 고객 커뮤니케이션',
      role4_b3: '일정·리스크·품질 관리와 이해관계자 조율',
      role4_pref: '우대: 공공·금융 SI 제안 및 수행 경험',
      cul1_title: '원팀 수평 문화',
      cul1_desc: '직급보다 역할로 이야기합니다. 의사결정이 빠른 규모로 움직입니다.',
      cul2_title: '실전 중심 성장',
      cul2_desc: '통신·교통·금융·공공의 대형 프로젝트에 처음부터 끝까지 참여합니다.',
      cul3_title: 'Full-Cycle 경험',
      cul3_desc: '설계·개발·운영(SM)을 한 흐름으로 경험하며 아키텍처 역량을 쌓습니다.',
      cul4_title: '유연한 협업',
      cul4_desc: '프로젝트 일정에 맞춘 협업과 문서·리뷰 중심의 투명한 커뮤니케이션.',

      /* contact */
      c_heading: '프로젝트 및 기술 문의',
      c_sub: '신규 플랫폼 구축, 기존 시스템 고도화 및 유지보수, 기술 제안(RFP) 상담을 원하시면 언제든 편하게 연락해 주세요.',
      c_addr_label: '본점 소재지',
      c_addr_val: '경기도 광명시 새빛공원로 67, 비동 2020호 (일직동, 광명역자이타워)',
      f_name: '성함 / 직함 *',
      f_company: '소속 기관 / 회사명 *',
      f_email: '이메일 *',
      f_topic: '문의 분야',
      opt_1: '모바일결제 교통 플랫폼',
      opt_2: 'IoT 원격관제 및 엔터프라이즈 SI/SM',
      opt_3: '통신사 제휴 부가서비스 플랫폼',
      opt_4: '보안 인증 인프라',
      opt_careers: '인재채용 지원',
      opt_5: '기타 제휴 및 상담',
      f_msg: '문의 내용 *',
      f_submit: '문의 보내기',
      footer_info: '주식회사 코웰솔루션 | 경기도 광명시 새빛공원로 67, 비동 2020호 (일직동, 광명역자이타워)',

      /* form / placeholders */
      form_status_ok: '문의가 정상적으로 접수되었습니다.',
      form_status_mail: '메일 앱이 열립니다. 내용을 확인하고 전송을 완료해 주세요.',
      form_status_fail: '전송에 실패했습니다. jhlee@co-well.co.kr 로 직접 보내주세요.',
      ph_name: '홍길동 팀장',
      ph_company: '회사명 입력',
      ph_email: 'name@company.com',
      ph_message: '프로젝트 개요, 일정 또는 요청사항을 간략히 남겨주세요.',
      mail_inquiry_subject: '[코웰솔루션 홈페이지 문의]',
      mail_career_subject: '[코웰솔루션 채용]',
      mail_career_general: '포지션 지원 문의',
      apply_form_prefill: '관심 포지션',
      apply_form_field_1: '주요 경력/기술:',
      apply_form_field_2: '포트폴리오/이력서 링크:',
      apply_form_role: '인재채용'
    },

    en: {
      /* navigation */
      nav_solutions: 'Solutions',
      nav_track: 'Track Record',
      nav_team: 'Expert Group',
      nav_careers: 'Careers',
      nav_contact: 'Contact',

      /* hero */
      hero_badge: 'Trusted Platform & Security Systems',
      hero_title: 'Setting the Standard for<br /><span class="text-brand-gradient">Trusted Platform &amp; Security</span> Systems.',
      hero_desc: 'From mobile payment and transit platforms and IoT remote monitoring (RMS) to telecom partner services (TSM/RAMS) and security & auth infrastructure — COWELL SOLUTION is a proven engineering group dedicated to mission-critical enterprise systems.',
      hero_cta_primary: 'Inquire a Project',
      hero_cta_secondary: 'Explore Solutions',
      hub_1: 'Payment & Transit',
      hub_2: 'IoT RMS & SI/SM',
      hub_3: 'Telecom Partner',
      hub_4: 'Security & Auth',
      hub_footer: '12+ Years Proven One-Team Architecture',
      stat_1: 'Telecom, Transit & Security Leadership',
      stat_2: 'End-to-End Proposal, Build & SM',
      stat_3: 'Payment · IoT · Telecom · Security',
      stat_4: 'Battle-Tested Core Engineering Group',

      /* solutions */
      sol_heading: '4 Core Business Pillars',
      sol_sub: 'We build mission-critical business platforms backed by field-proven architecture and long-term operational expertise.',
      p1_title: 'Mobile Payment & Transit Platform',
      p1_desc: 'End-to-end architecture and development covering HCE-based mobile transit and payment services, integrated mobile wallets, and complex payment (coupon & membership) platforms.',
      p1_b1: 'HCE-based mobile transit & payment platform engineering',
      p1_b2: 'Integrated mobile wallet & complex payment/promotion architecture',
      p1_b3: 'Standardized VAN/PG and merchant POS integration',
      p2_title: 'IoT Remote Monitoring & Enterprise SI/SM',
      p2_desc: 'Real-time IoT Remote Monitoring Systems (RMS) for distributed field devices alongside tailored enterprise system integration (SI) and reliable maintenance (SM).',
      p2_b1: 'IoT Remote Monitoring System (RMS) (flagship case: AED RMS)',
      p2_b2: 'Real-time device diagnostics, fault alerts & remote dashboards',
      p2_b3: 'Enterprise SI and high-availability system maintenance (SM)',
      p3_title: 'Telecom Partner Value-Added Platform',
      p3_desc: 'Design, development, and operation of carrier USIM-based partner value-added platforms (TSM, RAMS) seamlessly connecting financial, transit, and membership partners.',
      p3_b1: 'Carrier USIM-based TSM & RAMS partner service platforms',
      p3_b2: 'Secure interface integration across partner ecosystems',
      p3_b3: 'High-volume traffic handling and long-term service optimization',
      p4_title: 'Security & Authentication Infrastructure',
      p4_desc: 'Mission-critical security foundations including SCMS, authentication systems, key management (KMS)/HSM, and Over-The-Air (OTA) provisioning.',
      p4_b1: 'SCMS (Security Credential Management), auth & OTA systems',
      p4_b2: 'Financial KMS/key issuance and HSM encryption integration',
      p4_b3: 'Smartcard COS/Applet & security token architecture consulting',

      /* track record */
      tr_heading: 'Selected Track Record',
      tr_sub: 'Representative projects led by our core team across major telecom carriers, transit operators, financial institutions, and public agencies (text-only format in compliance with NDAs).',
      f_all: 'All',
      f_payment: 'Payment & Transit',
      f_iot: 'IoT & SI',
      f_telecom: 'Telecom',
      f_security: 'Security & Auth',
      tag_payment: 'Payment & Transit',
      tag_iot: 'IoT Monitoring',
      tag_telecom: 'Telecom Partner',
      tag_security: 'Security & Auth',
      tag_si: 'Public & Finance SI',
      r1_title: 'HCE Mobile Transit & Payment Platform Build & Operation',
      r1_desc: 'Designed, developed, and maintained HCE-based mobile transit and payment services (Mobile Tour Card, Corporate BizPay, Mobile Pay) for a major metropolitan transit operator.',
      r2_title: 'Carrier Integrated Mobile Wallet & Complex Payment System',
      r2_desc: 'Led PMO and complex payment (payment, coupon, membership, promotion) architecture, plus VAN/PG and merchant POS integration for a major telecom carrier.',
      r3_title: 'IoT Remote Monitoring System (RMS) Implementation',
      r3_desc: 'Flagship case: AED (Automated External Defibrillator) IoT RMS providing real-time battery/pad telemetry, automated fault alerts, and centralized fleet management.',
      r4_title: 'Telecom Partner Value-Added Platforms (TSM & RAMS)',
      r4_desc: 'Built and operated USIM-based TSM and RAMS platforms for major Korean mobile carriers, standardizing secure partner onboarding and protocols.',
      r5_title: 'SCMS, Authentication Systems & Mobile OTA Infrastructure',
      r5_desc: 'Architected, developed, and maintained Security Credential Management Systems (SCMS), enterprise authentication servers, and OTA provisioning infrastructure.',
      r6_title: 'Public Voucher Card Network & Financial KMS Enhancement',
      r6_desc: 'Overall PM for national next-gen voucher card production and delivery integration, financial key management/issuance software upgrade, and security token authentication.',
      r7_title: 'Financial Smartcard COS, Mass Issuance & Global EMV Consulting',
      r7_desc: 'Delivered smartcard COS, financial IC/e-money applets, HSM/SCMS mass issuance systems for major banks and card issuers, enterprise mobile IDs, and overseas bank EMV consulting.',

      /* team */
      team_heading: 'A Proven One-Team<br />Engineering &amp; Architecture Group',
      team_desc: 'COWELL SOLUTION is built on collective expertise, not a single individual. Core PMs, architects, and senior engineers who have delivered major telecom, transit, and financial security platforms together for over a decade have united as one team.',
      team_note: 'Combining the agility of a specialized tech firm with enterprise-grade delivery discipline.',
      t1_title: 'Domain-Specialized Architecture',
      t1_desc: 'From pre-sales technical consulting and security specifications to high-throughput server and database design.',
      t2_title: 'Disciplined PM/PMO Governance',
      t2_desc: 'CMMI-aligned schedule and quality management ensuring transparent communication and on-time delivery.',
      t3_title: 'Security-First Engineering',
      t3_desc: 'Deep mastery of HSM/KMS, SCMS, OTA, and strict financial and public-sector security compliance.',
      t4_title: 'Accountable Long-Term SM',
      t4_desc: 'Post-launch incident response, feature evolution, and partner scaling handled directly by the engineers who built the system.',

      /* careers */
      careers_badge: 'Always Hiring',
      careers_heading: 'Join the <span class="text-brand-gradient">One-Team</span><br />Behind Mission-Critical Platforms',
      careers_desc: 'We are always looking for core talent in mobile payment, IoT, telecom and security. COWELL SOLUTION is a group of specialists who have designed, built and operated large-scale enterprise systems for carriers, transit operators, banks and public agencies. In our One-Team culture, role and craft matter more than title — and you own a project from architecture to operation.',
      careers_process_label: 'Hiring Process',
      careers_process: 'Apply → Review → Interview → Offer',
      careers_culture_heading: 'How We Work as One Team',
      careers_cta_note: 'Send your CV, portfolio and the role you are interested in. We review applications year-round.',
      careers_cta_email: 'Apply by Email',
      careers_cta_form: 'Apply via Form',
      careers_apply: 'Apply',
      role1_title: 'Backend & Platform Architect',
      role1_desc: 'Design the high-volume transaction, settlement and integration layers of mobile payment and transit platforms — and stay accountable through operation.',
      role1_b1: 'Design and build payment/transit systems on Java and Spring',
      role1_b2: 'Integration architecture for VAN/PG and merchant POS systems',
      role1_b3: 'High-volume traffic, performance tuning and incident response',
      role1_pref: 'Preferred: experience in financial or transit payment domains',
      role2_title: 'Security & Authentication Engineer',
      role2_desc: 'Build PKI, KMS, HSM and OTA-based authentication infrastructure, and keep it trusted without downtime.',
      role2_b1: 'SCMS, certificate and key management (KMS/HSM) development',
      role2_b2: 'USIM and smartcard OTA provisioning systems',
      role2_b3: 'Translate financial and public-sector security requirements into working systems',
      role2_pref: 'Preferred: financial or public-sector security certification projects',
      role3_title: 'IoT, Embedded & RMS Engineer',
      role3_desc: 'Build and operate the remote monitoring (RMS) platform that connects field devices with control servers.',
      role3_b1: 'IoT RMS device-to-server integration development',
      role3_b2: 'Device telemetry, fault alerts and remote control features',
      role3_b3: 'Embedded firmware and communication protocol understanding',
      role3_pref: 'Preferred: medical or industrial device integration experience',
      role4_title: 'PM / PMO & Technical Sales',
      role4_desc: 'Lead financial, telecom and public SI projects, and turn customer technical challenges into proposals and delivery.',
      role4_b1: 'PM/PMO delivery for public, financial and telecom SI projects',
      role4_b2: 'Proposals, technical consulting and customer communication',
      role4_b3: 'Schedule, risk and quality management with stakeholder alignment',
      role4_pref: 'Preferred: public or financial SI proposal and delivery experience',
      cul1_title: 'One Team, Flat by Default',
      cul1_desc: 'Roles, not titles, drive the conversation. We move at the speed of a small, focused team.',
      cul2_title: 'Growth on Real Projects',
      cul2_desc: 'Own large telecom, transit, financial and public projects from kickoff to launch.',
      cul3_title: 'Full-Cycle Ownership',
      cul3_desc: 'Experience architecture, build and operation (SM) as one flow, and grow your architecture craft.',
      cul4_title: 'Flexible Collaboration',
      cul4_desc: 'Collaboration tuned to project rhythm, with documentation and review at the center.',

      /* contact */
      c_heading: 'Project & Technical Inquiries',
      c_sub: 'Reach out to discuss new platform builds, legacy modernization, maintenance contracts, or technical RFP consultations.',
      c_addr_label: 'Headquarters',
      c_addr_val: '2020, B-dong, 67, Saebitgongwon-ro, Gwangmyeong-si, Gyeonggi-do (Gwangmyeong Station Xi Tower)',
      f_name: 'Name / Title *',
      f_company: 'Organization / Company *',
      f_email: 'Email *',
      f_topic: 'Area of Interest',
      opt_1: 'Mobile Payment & Transit Platform',
      opt_2: 'IoT Remote Monitoring & Enterprise SI/SM',
      opt_3: 'Telecom Partner Value-Added Platform',
      opt_4: 'Security & Authentication Infrastructure',
      opt_careers: 'Careers — Application',
      opt_5: 'Other Partnership / Inquiry',
      f_msg: 'Project Details *',
      f_submit: 'Send Inquiry',
      footer_info: 'COWELL SOLUTION Co., Ltd. | 2020, B-dong, 67, Saebitgongwon-ro, Gwangmyeong-si, Gyeonggi-do, Korea',

      /* form / placeholders */
      form_status_ok: 'Your inquiry has been sent successfully.',
      form_status_mail: 'Your mail app will open. Please review the message and send it.',
      form_status_fail: 'Sending failed. Please email jhlee@co-well.co.kr directly.',
      ph_name: 'Jane Doe, Team Lead',
      ph_company: 'Company name',
      ph_email: 'name@company.com',
      ph_message: 'A short summary of the project, timeline or request.',
      mail_inquiry_subject: '[Cowell Solution Inquiry]',
      mail_career_subject: '[Cowell Solution Careers]',
      mail_career_general: 'General Application',
      apply_form_prefill: 'Role',
      apply_form_field_1: 'Key experience:',
      apply_form_field_2: 'Portfolio/CV link:',
      apply_form_role: 'Careers'
    }
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  var currentLang = 'ko';

  /* Tracks the auto-inserted careers template in #cf-message so that a language
     switch can re-render it, while any text the user typed is left untouched. */
  var lastAutoPrefill = '';
  var lastCareerRoleKey = '';

  function dict(lang) {
    return i18n[lang] || i18n.ko;
  }

  function t(key) {
    var value = dict(currentLang)[key];
    if (typeof value === 'string') return value;
    return dict('ko')[key] || '';
  }

  /* Strip tags for places that need plain text (mail subject, etc.). */
  function plain(html) {
    return String(html).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').trim();
  }

  /* ------------------------------------------------------------------------
     Language switch
     ------------------------------------------------------------------------ */
  function setLang(lang, persist) {
    if (!i18n[lang]) lang = 'ko';
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var value = i18n[lang][key];
      if (typeof value === 'string') el.innerHTML = value;
      else if (window.console) console.warn('[i18n] missing key:', lang, key);
    });

    var activeClass = 'px-3 py-1 rounded-full bg-navy text-white transition';
    var idleClass = 'px-3 py-1 rounded-full text-slate-500 hover:text-navy transition';
    var btnKr = document.getElementById('btn-kr');
    var btnEn = document.getElementById('btn-en');
    var btnMobile = document.getElementById('btn-lang-mobile');

    if (btnKr) {
      btnKr.className = lang === 'ko' ? activeClass : idleClass;
      btnKr.setAttribute('aria-pressed', String(lang === 'ko'));
    }
    if (btnEn) {
      btnEn.className = lang === 'en' ? activeClass : idleClass;
      btnEn.setAttribute('aria-pressed', String(lang === 'en'));
    }
    if (btnMobile) {
      btnMobile.textContent = lang === 'ko' ? 'EN' : 'KR';
      btnMobile.setAttribute('aria-label', lang === 'ko' ? 'Switch to English' : '한국어로 보기');
    }

    /* Placeholders are not covered by data-i18n. */
    var ph = {
      'cf-name': 'ph_name',
      'cf-company': 'ph_company',
      'cf-email': 'ph_email',
      'cf-message': 'ph_message'
    };
    Object.keys(ph).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute('placeholder', t(ph[id]));
    });

    /* The pre-filled careers template is a textarea value, not a placeholder or
       data-i18n element, so re-render it here — but only while it is still the
       untouched template (never overwrite what the user typed). */
    var msgField = document.getElementById('cf-message');
    if (msgField && lastAutoPrefill && msgField.value === lastAutoPrefill) {
      msgField.value = buildCareerFormTemplate(lastCareerRoleKey);
      lastAutoPrefill = msgField.value;
    }

    if (persist !== false) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (err) {
        /* storage may be unavailable (private mode / file://) */
      }
    }

    refreshCareerLinks();

    document.dispatchEvent(new CustomEvent('cowell:langchange', { detail: { lang: lang } }));
  }

  function toggleLang() {
    setLang(currentLang === 'ko' ? 'en' : 'ko');
  }

  /* ------------------------------------------------------------------------
     Track record filter
     ------------------------------------------------------------------------ */
  function filterRecords(cat) {
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      var isActive = btn.getAttribute('data-cat') === cat;
      btn.className = isActive
        ? 'filter-btn px-4 py-2 rounded-full text-xs font-bold bg-navy text-white shadow-sm transition'
        : 'filter-btn px-4 py-2 rounded-full text-xs font-bold bg-white text-slate-600 border border-slate-200 hover:border-cyanbrand/50 transition';
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('.record-card').forEach(function (card) {
      var show = cat === 'all' || card.getAttribute('data-category') === cat;
      card.classList.toggle('hidden', !show);
    });
  }

  /* ------------------------------------------------------------------------
     Careers — pre-filled e-mail
     ------------------------------------------------------------------------ */
  function careerMailto(roleKey) {
    var roleTitle = roleKey ? plain(t(roleKey + '_title')) : '';

    var subject = currentLang === 'ko'
      ? t('mail_career_subject') + ' ' + (roleTitle ? roleTitle + ' 지원 문의' : t('mail_career_general'))
      : t('mail_career_subject') + ' ' + (roleTitle ? 'Application — ' + roleTitle : t('mail_career_general'));

    var lines = currentLang === 'ko'
      ? [
          '안녕하세요, 코웰솔루션 채용 담당자님.',
          '',
          '아래 포지션에 지원하고자 연락드립니다.',
          '',
          roleTitle ? '- 관심 포지션: ' + roleTitle : '- 관심 포지션:',
          '- 성함:',
          '- 연락처:',
          '- 주요 경력/기술:',
          '- 포트폴리오/이력서 링크:',
          '',
          '감사합니다.'
        ]
      : [
          'Hello COWELL SOLUTION hiring team,',
          '',
          'I would like to apply for the role below.',
          '',
          roleTitle ? '- Role: ' + roleTitle : '- Role:',
          '- Name:',
          '- Phone:',
          '- Key experience:',
          '- Portfolio/CV link:',
          '',
          'Thank you.'
        ];

    return 'mailto:' + MAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n'));
  }

  /* Refreshes the pre-filled mailto: link with the current language/role and
     lets the anchor navigate normally (works without JS via the plain href). */
  function applyByEmail(el) {
    if (el && el.setAttribute) {
      var roleKey = el.getAttribute('data-role') || '';
      el.setAttribute('href', careerMailto(roleKey));
    }
    return true;
  }

  function refreshCareerLinks() {
    document.querySelectorAll('a[data-role]').forEach(function (link) {
      link.setAttribute('href', careerMailto(link.getAttribute('data-role') || ''));
    });
  }

  /* ------------------------------------------------------------------------
     Careers — hand over to the contact form
     ------------------------------------------------------------------------ */

  /* Builds the careers pre-fill in the current language. */
  function buildCareerFormTemplate(roleKey) {
    var roleTitle = roleKey ? plain(t(roleKey + '_title')) : '';
    return [
      t('apply_form_prefill') + ': ' + (roleTitle || t('apply_form_role')),
      '',
      t('apply_form_field_1'),
      t('apply_form_field_2')
    ].join('\n');
  }

  function applyByForm(roleKey) {
    var topic = document.getElementById('cf-topic');
    var message = document.getElementById('cf-message');
    var form = document.getElementById('contact-form');
    var section = document.getElementById('contact');

    if (topic) topic.value = '인재채용 지원';

    if (message && (!message.value.trim() || message.value === lastAutoPrefill)) {
      lastCareerRoleKey = roleKey || '';
      message.value = buildCareerFormTemplate(lastCareerRoleKey);
      lastAutoPrefill = message.value;
    }

    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });

    if (form) {
      form.classList.add('form-highlight');
      window.setTimeout(function () { form.classList.remove('form-highlight'); }, 2400);
    }

    window.setTimeout(function () {
      var name = document.getElementById('cf-name');
      if (name) name.focus({ preventScroll: true });
    }, 700);
  }

  /* ------------------------------------------------------------------------
     Contact form
     ------------------------------------------------------------------------ */
  function handleSubmit(event) {
    event.preventDefault();

    var form = event.target;
    var status = document.getElementById('form-status');
    var submit = form.querySelector('button[type="submit"]');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var data = new FormData(form);

    function done(key) {
      if (!status) return;
      status.textContent = t(key);
      status.classList.remove('hidden');
    }

    if (FORMSPREE_ENDPOINT) {
      if (submit) submit.disabled = true;
      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          done('form_status_ok');
          form.reset();
        })
        .catch(function () {
          done('form_status_fail');
        })
        .finally(function () {
          if (submit) submit.disabled = false;
        });
      return;
    }

    var subject = t('mail_inquiry_subject') + ' ' + (data.get('topic') || '') + ' - ' + (data.get('company') || '');
    var body = currentLang === 'ko'
      ? [
          '성함/직함: ' + (data.get('name') || ''),
          '소속: ' + (data.get('company') || ''),
          '이메일: ' + (data.get('email') || ''),
          '문의 분야: ' + (data.get('topic') || ''),
          '',
          '문의 내용:',
          data.get('message') || ''
        ].join('\n')
      : [
          'Name/Title: ' + (data.get('name') || ''),
          'Company: ' + (data.get('company') || ''),
          'Email: ' + (data.get('email') || ''),
          'Area: ' + (data.get('topic') || ''),
          '',
          'Message:',
          data.get('message') || ''
        ].join('\n');

    done('form_status_mail');
    window.location.href = 'mailto:' + MAIL_TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  function initMenu() {
    var toggle = document.getElementById('menu-toggle');
    var menu = document.getElementById('mobile-menu');
    var header = document.querySelector('header');
    if (!toggle || !menu) return;

    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');

    function setMenu(open) {
      menu.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    toggle.addEventListener('click', function () {
      setMenu(menu.classList.contains('hidden'));
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });

    document.addEventListener('click', function (event) {
      if (!header || !header.contains(event.target)) setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll spy — highlight the section in view
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('nav a.nav-link'));
    if (!links.length) return;

    var pairs = links
      .map(function (link) {
        var id = link.getAttribute('href');
        if (!id || id.charAt(0) !== '#') return null;
        var section = document.getElementById(id.slice(1));
        return section ? { link: link, section: section } : null;
      })
      .filter(Boolean)
      .sort(function (a, b) { return a.section.offsetTop - b.section.offsetTop; });

    if (!pairs.length) return;

    var ticking = false;

    function update() {
      ticking = false;
      var probe = window.scrollY + window.innerHeight * 0.35;
      var active = pairs[0];

      pairs.forEach(function (pair) {
        if (probe >= pair.section.offsetTop) active = pair;
      });

      /* At the very bottom the last section (contact) wins. */
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        active = pairs[pairs.length - 1];
      }

      links.forEach(function (link) {
        link.classList.toggle('is-active', link === active.link);
      });
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      saved = null;
    }
    setLang(saved && i18n[saved] ? saved : 'ko', false);

    initMenu();
    initScrollSpy();

    var form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', handleSubmit);
      form.addEventListener('input', function () {
        var status = document.getElementById('form-status');
        if (status) status.classList.add('hidden');
      });
    }
  }

  /* Expose for inline handlers in index.html */
  window.setLang = setLang;
  window.toggleLang = toggleLang;
  window.filterRecords = filterRecords;
  window.applyByEmail = applyByEmail;
  window.applyByForm = applyByForm;
  window.refreshCareerLinks = refreshCareerLinks;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
