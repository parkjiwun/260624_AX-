import streamlit as st
import streamlit.components.v1 as components

# 1. 스트림릿 페이지 레이아웃 및 탭 타이틀 설정
st.set_page_config(
    page_title="천안시 7월 날씨 & 바람 정보 허브",
    page_icon="🌤️",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# 2. 스트림릿 고유의 헤더, 푸터, 외부 여백 제거하여 대시보드가 화면 전체를 차지하도록 스타일 설정
st.markdown("""
    <style>
        #MainMenu {visibility: hidden;}
        footer {visibility: hidden;}
        header {visibility: hidden;}
        .block-container {
            padding-top: 0rem;
            padding-bottom: 0rem;
            padding-left: 0rem;
            padding-right: 0rem;
        }
        iframe {
            display: block;
            border-style: none;
        }
    </style>
""", unsafe_allow_html=True)

# 3. HTML/CSS/JS 소스 코드를 읽어와 인라인(Inline)으로 융합
try:
    with open("index.html", "r", encoding="utf-8") as f:
        html_content = f.read()
    with open("styles.css", "r", encoding="utf-8") as f:
        css_content = f.read()
    with open("app.js", "r", encoding="utf-8") as f:
        js_content = f.read()

    # 로컬 경로 링크 태그를 파이썬을 사용해 인라인 스타일/스크립트 태그로 대체
    # Streamlit iframe 안에서 상대 경로의 로컬 파일들이 로드되지 않는 문제를 완벽히 해결합니다.
    html_content = html_content.replace(
        '<link rel="stylesheet" href="styles.css">',
        f'<style>{css_content}</style>'
    )
    html_content = html_content.replace(
        '<script src="app.js"></script>',
        f'<script>{js_content}</script>'
    )

    # 4. 융합된 HTML 문서를 iframe 컴포넌트로 렌더링
    # 스크롤 가능하게 하고 대시보드 높이에 맞게 1800px로 설정합니다.
    components.html(html_content, height=1800, scrolling=True)

except FileNotFoundError as e:
    st.error(f"필수 웹 에셋 파일(index.html, styles.css, app.js) 중 일부를 찾을 수 없습니다: {e}")
except Exception as e:
    st.error(f"애플리케이션 구동 중 오류가 발생했습니다: {e}")
