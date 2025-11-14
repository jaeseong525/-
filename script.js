// DOM(문서 객체 모델)이 완전히 로드된 후 스크립트 실행
document.addEventListener('DOMContentLoaded', () => {

    // 필요한 요소들을 선택
    const navButtons = document.querySelectorAll('.nav-btn');
    const contentSections = document.querySelectorAll('.content-section');

    // 모든 내비게이션 버튼에 대해 클릭 이벤트 리스너 추가
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            // 클릭된 버튼에서 'data-target' 속성 값 (표시할 콘텐츠의 id)을 가져옴
            const targetId = button.dataset.target;

            // 1. 모든 버튼에서 'active' 클래스 제거
            navButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // 2. 클릭된 버튼에만 'active' 클래스 추가
            button.classList.add('active');

            // 3. 모든 콘텐츠 섹션에서 'active' 클래스 제거 (숨김)
            contentSections.forEach(section => {
                section.classList.remove('active');
            });

            // 4. 'data-target' 값과 일치하는 id를 가진 콘텐츠 섹션에 'active' 클래스 추가 (보이게)
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});