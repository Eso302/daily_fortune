"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

const CHARACTERS = [{"id": 1,"genre": "뮤지컬","work": "위키드","character": "엘파바","axis": "오해","fortune": "오늘 당신을 오해하는 사람 최소 한 명. 굳이 해명하지 말고 그냥 날아오르세요.","stage": "중력이 사라진 수직 공간","object": "빗자루 — 변명 대신 높이로 답할 것"},{"id": 2,"genre": "뮤지컬","work": "위키드","character": "글린다","axis": "인기","fortune": "인싸력 최고조. 다만 오늘 한 칭찬은 세 배로 소문납니다.","stage": "분홍 버블이 떠다니는 무대","object": "마법봉 — 말끝을 예쁘게 다듬을 것"},{"id": 3,"genre": "뮤지컬","work": "레미제라블","character": "장발장","axis": "관대함","fortune": "과거 얘기 꺼내는 사람이 있어도 오늘은 밥을 사주세요. 이자가 붙어 돌아옵니다.","stage": "하수구에서 지상으로 오르는 계단","object": "은촛대 — 되갚지 않아도 되는 것 하나 주기"},{"id": 4,"genre": "뮤지컬","work": "레미제라블","character": "자베르","axis": "원칙","fortune": "원칙대로 하면 이깁니다. 근데 오늘은 지는 쪽이 훨씬 편해요.","stage": "난간 한 줄 위","object": "별 — 기준을 남에게 들이대지 말 것"},{"id": 5,"genre": "뮤지컬","work": "레미제라블","character": "에포닌","axis": "짝사랑","fortune": "티 안 낸 마음은 오늘도 안 들킵니다. 대신 우산은 꼭 챙기세요.","stage": "비 내리는 골목","object": "우산 — 오늘은 나부터 덮을 것"},{"id": 6,"genre": "뮤지컬","work": "레미제라블","character": "앙졸라","axis": "리더십","fortune": "누군가 오늘 결정을 당신에게 미룹니다. 깃발은 먼저 든 사람이 듭니다.","stage": "가구로 쌓은 바리케이드","object": "붉은 깃발 — 먼저 손들 것"},{"id": 7,"genre": "뮤지컬","work": "오페라의 유령","character": "팬텀","axis": "집착","fortune": "붙잡을수록 멀어지는 날. 지하에 두고 온 감정 하나, 오늘은 올려 보내세요.","stage": "촛불이 뜨는 지하 호수","object": "가면 — 벗어도 아무도 안 놀랍니다"},{"id": 8,"genre": "뮤지컬","work": "오페라의 유령","character": "크리스틴","axis": "선택","fortune": "제안이 두 개 옵니다. 화려한 쪽 말고 밝은 쪽.","stage": "분장실 거울 뒤 통로","object": "장미 한 송이 — 받되 따라가지는 말 것"},{"id": 9,"genre": "뮤지컬","work": "시카고","character": "록시 하트","axis": "주목","fortune": "오늘 반응 좋습니다. 근데 주목은 짧아요, 실속부터 챙기세요.","stage": "핀조명 원 하나","object": "손거울 — 화면 밖의 나도 볼 것"},{"id": 10,"genre": "뮤지컬","work": "시카고","character": "벨마 켈리","axis": "경쟁","fortune": "라이벌과 손잡는 게 이득인 날. 자존심은 커튼콜에 챙기세요.","stage": "철창 사이 조명","object": "검은 깃털부채 — 반쯤 가리고 협상할 것"},{"id": 11,"genre": "뮤지컬","work": "시카고","character": "빌리 플린","axis": "말","fortune": "오늘 말로 풀 수 있는 건 다 풀립니다. 서류는 내일 쓰세요.","stage": "기자들이 둘러싼 원형","object": "만년필 — 말한 건 적어둘 것"},{"id": 12,"genre": "뮤지컬","work": "모차르트!","character": "볼프강","axis": "재능","fortune": "하고 싶은 걸 먼저 하세요. 오늘의 낙서가 대표작이 됩니다.","stage": "붉은 잉크가 번지는 책상","object": "깃펜 — 검열 없이 한 장 쓸 것"},{"id": 13,"genre": "뮤지컬","work": "모차르트!","character": "콜로레도","axis": "통제","fortune": "붙잡아둬 봐야 마음은 이미 나갔습니다. 놓아주면 평판이 남아요.","stage": "높은 등받이 의자 하나","object": "붉은 인장 — 오늘은 찍지 말 것"},{"id": 14,"genre": "뮤지컬","work": "엘리자벳","character": "엘리자벳","axis": "자유","fortune": "일정 하나 취소해도 세상 안 무너집니다. 오늘은 도망쳐도 되는 날.","stage": "흔들리는 밧줄 다리","object": "별 모양 머리핀 — 나를 위해 꽂을 것"},{"id": 15,"genre": "뮤지컬","work": "엘리자벳","character": "토트","axis": "유혹","fortune": "달콤한 제안이 옵니다. 계약서는 내일 읽으세요.","stage": "끝이 안 보이는 검은 계단","object": "검은 장갑 — 악수 전에 조건 확인"},{"id": 16,"genre": "뮤지컬","work": "엘리자벳","character": "루케니","axis": "관찰","fortune": "오늘은 참견 대신 기록. 옮긴 말은 그대로 돌아옵니다.","stage": "관객석 쪽으로 튀어나온 돌출무대","object": "신문 스크랩 — 보되 말하지 말 것"},{"id": 17,"genre": "뮤지컬","work": "지킬앤하이드","character": "헨리 지킬","axis": "과로","fortune": "일 하나 더 맡으면 오늘 밤의 당신은 딴사람 됩니다.","stage": "조명 두 개가 교차하는 실험대","object": "시험관 — 오늘은 뚜껑 닫아둘 것"},{"id": 18,"genre": "뮤지컬","work": "지킬앤하이드","character": "하이드","axis": "충동","fortune": "하고 싶은 말 다 하면 시원한데, 오늘은 커튼콜이 없습니다.","stage": "붉게 물든 뒷골목","object": "지팡이 — 한 박자 늦게 짚을 것"},{"id": 19,"genre": "뮤지컬","work": "지킬앤하이드","character": "루시","axis": "다정","fortune": "오늘 받은 친절은 진짜입니다. 의심하지 마세요.","stage": "싸구려 조명 아래 작은 무대","object": "편지 — 답장 오늘 안에 보낼 것"},{"id": 20,"genre": "뮤지컬","work": "헤드윅","character": "헤드윅","axis": "정체성","fortune": "남이 붙여준 이름 말고 스스로 부르는 이름으로 사세요.","stage": "반쪽만 지어진 무대","object": "금발 가발 — 쓰든 벗든 내 선택"},{"id": 21,"genre": "뮤지컬","work": "헤드윅","character": "이츠하크","axis": "조력","fortune": "오늘 뒤에서 받쳐준 사람에게 마이크를 넘기세요.","stage": "앰프 뒤 그늘","object": "코러스 마이크 — 이름 불러줄 것"},{"id": 22,"genre": "뮤지컬","work": "프랑켄슈타인","character": "빅터","axis": "야망","fortune": "밤새우면 결과는 나옵니다. 근데 책임질 사람도 당신이에요.","stage": "번개가 치는 실험탑","object": "수술 장갑 — 시작 전에 끝을 정할 것"},{"id": 23,"genre": "뮤지컬","work": "프랑켄슈타인","character": "앙리","axis": "인정","fortune": "인정받고 싶은 마음, 오늘은 티 내도 됩니다.","stage": "금 간 거울 벽","object": "깨진 거울 — 조각도 비춥니다"},{"id": 24,"genre": "뮤지컬","work": "영웅","character": "안중근","axis": "결단","fortune": "미루던 결정, 오늘이 그날입니다. 약속은 손가락 걸고.","stage": "눈 덮인 자작나무 숲","object": "손도장 — 되돌릴 수 없게 만들 것"},{"id": 25,"genre": "뮤지컬","work": "영웅","character": "설희","axis": "신중","fortune": "말 아끼는 게 이득. 오늘 흘린 정보가 내일 돌아옵니다.","stage": "기차 객실 창가","object": "손수건 — 입 대신 손에 쥘 것"},{"id": 26,"genre": "뮤지컬","work": "서편제","character": "송화","axis": "인내","fortune": "성과 없어도 소리는 쌓입니다. 오늘은 그냥 반복하세요.","stage": "끝이 안 보이는 돌담길","object": "북채 — 박자만 유지할 것"},{"id": 27,"genre": "뮤지컬","work": "서편제","character": "동호","axis": "떠남","fortune": "떠나온 자리 돌아보고 싶은 날. 연락 한 통 해도 됩니다.","stage": "길이 갈라지는 언덕","object": "북 — 두드려서 신호 보낼 것"},{"id": 28,"genre": "뮤지컬","work": "빨래","character": "나영","axis": "생활","fortune": "월세, 잔고, 영수증. 오늘은 소소한 게 사람을 살립니다.","stage": "옥탑 빨랫줄","object": "빨래집게 — 널어두면 마릅니다"},{"id": 29,"genre": "뮤지컬","work": "빨래","character": "솔롱고","axis": "낯섦","fortune": "오늘 처음 가는 곳에서 좋은 사람 만납니다.","stage": "골목 계단참","object": "젖은 셔츠 — 마를 때까지 기다릴 것"},{"id": 30,"genre": "뮤지컬","work": "여신님이 보고 계셔","character": "류순호","axis": "선의의 거짓말","fortune": "오늘의 하얀 거짓말은 잘 굴러갑니다. 딱 하나까지만.","stage": "표류하는 섬","object": "편지 — 진짜 마음은 따로 적어둘 것"},{"id": 31,"genre": "뮤지컬","work": "여신님이 보고 계셔","character": "한영범","axis": "자제","fortune": "화 참는 게 오늘의 승부. 세 번 숨 쉬면 이깁니다.","stage": "사방이 바다인 좁은 갑판","object": "나침반 — 방향만 확인할 것"},{"id": 32,"genre": "뮤지컬","work": "김종욱 찾기","character": "여자","axis": "첫사랑","fortune": "옛날 사람 검색하고 싶은 날. 검색은 하되 팔로우는 하지 마세요.","stage": "인도행 기차 안","object": "여행 가방 — 과거는 부치고 갈 것"},{"id": 33,"genre": "뮤지컬","work": "김종욱 찾기","character": "멀티맨","axis": "멀티태스킹","fortune": "역할 세 개가 동시에 옵니다. 순서대로 하면 다 됩니다.","stage": "암전 없이 전환되는 무대","object": "모자 세 개 — 하나씩 바꿔 쓸 것"},{"id": 34,"genre": "뮤지컬","work": "캣츠","character": "그리자벨라","axis": "재기","fortune": "다시 시작하기 좋은 날. 오늘의 메모리는 좋은 쪽으로만.","stage": "달빛 아래 폐타이어 더미","object": "낡은 목도리 — 버리지 말고 빨 것"},{"id": 35,"genre": "뮤지컬","work": "캣츠","character": "럼 텀 터거","axis": "변덕","fortune": "하고 싶은 게 계속 바뀌는 날. 오늘은 그래도 됩니다.","stage": "객석까지 이어지는 통로","object": "가죽 재킷 — 기분 따라 걸칠 것"},{"id": 36,"genre": "뮤지컬","work": "맨 오브 라만차","character": "돈키호테","axis": "이상","fortune": "남들이 풍차라고 해도 오늘은 거인으로 보세요. 그게 맞을 때가 있어요.","stage": "지하 감옥에 세운 간이무대","object": "세숫대야 투구 — 우스워도 쓸 것"},{"id": 37,"genre": "뮤지컬","work": "맨 오브 라만차","character": "알돈자","axis": "자존","fortune": "누가 당신을 함부로 부르면 정정하세요. 이름은 당신이 정합니다.","stage": "주막 한가운데","object": "나무 물통 — 내려놓고 말할 것"},{"id": 38,"genre": "뮤지컬","work": "맨 오브 라만차","character": "산초","axis": "동행","fortune": "이유 없이 곁을 지켜주는 사람이 오늘의 행운입니다.","stage": "먼지 나는 길","object": "당나귀 방울 — 옆에 있다고 알릴 것"},{"id": 39,"genre": "뮤지컬","work": "에비타","character": "에바","axis": "야망","fortune": "올라갈 기회가 옵니다. 발코니에 서기 전에 계단 상태부터 확인.","stage": "군중을 내려다보는 발코니","object": "마이크 — 첫 문장을 준비할 것"},{"id": 40,"genre": "뮤지컬","work": "에비타","character": "체","axis": "거리두기","fortune": "한 발 떨어져서 보는 눈이 오늘 제일 정확합니다.","stage": "무대 가장자리","object": "수첩 — 판단 전에 기록할 것"},{"id": 41,"genre": "뮤지컬","work": "사운드 오브 뮤직","character": "마리아","axis": "시작","fortune": "새 환경 어색해도 사흘이면 익숙해집니다. 커튼으로 옷도 만드는데요.","stage": "바람 부는 언덕","object": "기타 — 첫 소리부터 낼 것"},{"id": 42,"genre": "뮤지컬","work": "해밀턴","character": "알렉산더 해밀턴","axis": "기회","fortune": "쓸 기회가 왔을 때 쓰세요. 오늘은 던져도 되는 날.","stage": "회전하는 원형무대","object": "깃펜 — 초안이라도 남길 것"},{"id": 43,"genre": "뮤지컬","work": "해밀턴","character": "에런 버","axis": "기다림","fortune": "기다리면 오긴 오는데 오늘은 좀 늦습니다. 조급함이 적이에요.","stage": "무대 뒤편 어둠","object": "회중시계 — 시간만 확인할 것"},{"id": 44,"genre": "뮤지컬","work": "스위니 토드","character": "스위니 토드","axis": "복수","fortune": "묵은 감정 꺼내면 하루가 통째로 날아갑니다. 오늘은 덮으세요.","stage": "이층으로 뚫린 좁은 계단","object": "은빛 도구 — 서랍에 넣어둘 것"},{"id": 45,"genre": "뮤지컬","work": "스위니 토드","character": "러빗 부인","axis": "실속","fortune": "남 사정보다 내 가게 정산이 먼저. 오늘은 계산기 두드리세요.","stage": "김이 오르는 좁은 주방","object": "밀대 — 밀어붙일 건 밀 것"},{"id": 46,"genre": "뮤지컬","work": "웃는 남자","character": "그윈플렌","axis": "표정","fortune": "웃고 있어도 괜찮지 않은 날. 한 사람에게는 말해도 됩니다.","stage": "천막 극장 안","object": "붉은 천 — 얼굴 말고 마음을 가릴 것"},{"id": 47,"genre": "뮤지컬","work": "레베카","character": "댄버스 부인","axis": "과거","fortune": "지나간 사람 얘기 오늘 꺼내지 마세요. 불붙습니다.","stage": "닫혀 있는 서관의 방","object": "열쇠 — 오늘은 돌리지 말 것"},{"id": 48,"genre": "뮤지컬","work": "레베카","character": "나","axis": "자신감","fortune": "비교 그만. 오늘은 당신 이름으로 불릴 자격 충분합니다.","stage": "거대한 저택의 계단참","object": "손편지 — 내 이름 또박또박 쓸 것"},{"id": 49,"genre": "뮤지컬","work": "미스 사이공","character": "엔지니어","axis": "생존력","fortune": "오늘은 뻔뻔함이 능력입니다. 될 때까지 말 붙이세요.","stage": "네온이 깜빡이는 클럽","object": "여권 — 다음 수를 준비할 것"},{"id": 50,"genre": "뮤지컬","work": "지붕 위의 바이올린","character": "테비에","axis": "전통과 변화","fortune": "고집 하나만 접으면 오늘 집안이 편해집니다.","stage": "기울어진 지붕","object": "우유통 — 무거운 건 나눠 들 것"},{"id": 51,"genre": "연극","work": "만선","character": "곰치","axis": "집념","fortune": "바다는 오늘도 만선을 약속하지만 지킨 적은 없습니다. 확신이 셀수록 한 번 더 접으세요.","stage": "사방이 물로 막힌 판잣집","object": "젖은 그물 — 붙잡은 게 뭔지 확인할 것"},{"id": 52,"genre": "연극","work": "만선","character": "구포댁","axis": "지킴","fortune": "오늘은 붙잡는 게 맞습니다. 말리는 사람이 당신 편이에요.","stage": "문이 바다 쪽으로만 난 방","object": "등불 — 문 앞에 걸어둘 것"},{"id": 53,"genre": "연극","work": "살아있는 이중생 각하","character": "이중생","axis": "잔꾀","fortune": "꼼수는 오늘 들킵니다. 정공법이 제일 빠른 날.","stage": "병풍 뒤가 훤히 보이는 대청","object": "도장 — 정직하게 찍을 것"},{"id": 54,"genre": "연극","work": "오구","character": "노모","axis": "놓아주기","fortune": "무거운 일을 웃으면서 처리하게 되는 날. 농담해도 됩니다.","stage": "굿판이 벌어진 마당","object": "꽃신 — 가볍게 신을 것"},{"id": 55,"genre": "연극","work": "청춘예찬","character": "청년","axis": "무기력","fortune": "아무것도 안 해도 되는 날. 대신 창문은 한 번 여세요.","stage": "형광등 하나 켜진 방","object": "담요 — 개키지 않아도 됨"},{"id": 56,"genre": "연극","work": "맹진사댁 경사","character": "맹진사","axis": "계산","fortune": "재고 따지다 좋은 인연 놓칩니다. 오늘은 조건 말고 사람을 보세요.","stage": "혼례 준비로 어수선한 마당","object": "주판 — 잠깐 덮어둘 것"},{"id": 57,"genre": "연극","work": "산불","character": "점례","axis": "비밀","fortune": "감춘 일이 하나 있죠. 오늘은 들킬 확률이 높습니다. 먼저 말하세요.","stage": "대숲으로 둘러싸인 뒤란","object": "대나무 — 흔들려도 안 부러짐"},{"id": 58,"genre": "연극","work": "파수꾼","character": "다","axis": "진실","fortune": "다들 이리라고 하는 것, 오늘은 당신 눈으로 직접 확인하세요.","stage": "높은 망루","object": "망원경 — 멀리 보고 판단할 것"},{"id": 59,"genre": "연극","work": "파수꾼","character": "촌장","axis": "명분","fortune": "좋은 뜻이라도 오늘은 방식이 문제가 됩니다.","stage": "마을이 내려다보이는 언덕","object": "종 — 울리기 전에 이유를 셀 것"},{"id": 60,"genre": "연극","work": "에쿠우스","character": "앨런","axis": "열정","fortune": "이상해 보여도 좋아하는 건 좋아하는 겁니다. 오늘은 숨기지 마세요.","stage": "원형 링 위 말굽 소리","object": "고삐 — 쥐되 조이지 말 것"},{"id": 61,"genre": "연극","work": "에쿠우스","character": "다이사트","axis": "권태","fortune": "남 고치는 사이 내 마음 방치 중. 오늘은 내 진료부터.","stage": "관찰석에 둘러싸인 진료실","object": "안경 — 벗고 볼 것"},{"id": 62,"genre": "연극","work": "아마데우스","character": "살리에리","axis": "질투","fortune": "비교하면 오늘 하루 통째로 손해입니다. 내 악보만 보세요.","stage": "촛불 꺼져가는 서재","object": "악보 — 남의 것 덮을 것"},{"id": 63,"genre": "연극","work": "아마데우스","character": "모차르트","axis": "눈치","fortune": "재능은 충분한데 오늘은 말투가 문제입니다. 한 톤만 낮추세요.","stage": "화려한 궁정 홀","object": "깃펜 — 말보다 먼저 쓸 것"},{"id": 64,"genre": "연극","work": "햄릿","character": "햄릿","axis": "지연","fortune": "생각 3분, 결정 1초. 오늘 미루면 내일은 두 배로 무겁습니다.","stage": "안개 낀 성벽","object": "해골 — 결론부터 볼 것"},{"id": 65,"genre": "연극","work": "햄릿","character": "오필리아","axis": "감정","fortune": "울어도 되는 날. 대신 물가에는 가지 말고 사람 옆에 있으세요.","stage": "꽃이 흩어진 개울가","object": "들꽃 — 누군가에게 건넬 것"},{"id": 66,"genre": "연극","work": "맥베스","character": "맥베스","axis": "야심","fortune": "솔깃한 예언이 들리는 날. 근데 그 예언, 조건이 붙어 있습니다.","stage": "안개와 마녀들의 황야","object": "왕관 — 오늘은 써보지 말 것"},{"id": 67,"genre": "연극","work": "맥베스","character": "맥베스 부인","axis": "찝찝함","fortune": "마음에 걸리는 일 하나, 오늘 정리해야 잠이 옵니다.","stage": "촛불 든 복도","object": "손수건 — 씻는 대신 털어놓을 것"},{"id": 68,"genre": "연극","work": "오셀로","character": "이아고","axis": "말","fortune": "오늘 옮긴 한마디가 제일 큰 사고가 됩니다. 입 다물면 무사해요.","stage": "기둥 뒤 그림자","object": "손수건 — 남의 것 건드리지 말 것"},{"id": 69,"genre": "연극","work": "오셀로","character": "오셀로","axis": "의심","fortune": "확인 없이 믿거나, 믿기 전에 확인하거나. 중간이 제일 위험합니다.","stage": "바람 부는 성채","object": "등불 — 직접 비춰볼 것"},{"id": 70,"genre": "연극","work": "로미오와 줄리엣","character": "로미오","axis": "성급함","fortune": "오늘 내린 결정은 하루만 묵히세요. 반나절이면 상황이 바뀝니다.","stage": "담장 아래 정원","object": "편지 — 보내기 전에 다시 읽을 것"},{"id": 71,"genre": "연극","work": "로미오와 줄리엣","character": "줄리엣","axis": "용기","fortune": "반대가 있어도 오늘은 당신 쪽이 맞습니다. 대신 혼자 정하지는 마세요.","stage": "발코니","object": "반지 — 약속은 소리 내어 할 것"},{"id": 72,"genre": "연극","work": "로미오와 줄리엣","character": "머큐시오","axis": "농담","fortune": "농담 반 진담 반이 오늘 제일 잘 통합니다. 선은 지키고요.","stage": "광장 한복판","object": "칼 — 장난으로도 뽑지 말 것"},{"id": 73,"genre": "연극","work": "십이야","character": "비올라","axis": "유연함","fortune": "역할 바꿔 서보면 답이 나오는 날. 오늘은 다른 옷을 입어보세요.","stage": "난파선이 닿은 해변","object": "남장 외투 — 잠깐 걸쳐볼 것"},{"id": 74,"genre": "연극","work": "십이야","character": "말볼리오","axis": "착각","fortune": "그 사람 호의, 생각보다 가볍습니다. 노란 스타킹은 참으세요.","stage": "거울 많은 저택","object": "편지 — 두 번 읽고 판단할 것"},{"id": 75,"genre": "연극","work": "템페스트","character": "프로스페로","axis": "마무리","fortune": "오래 끌던 일 하나 정리할 때. 용서하면 그날로 끝납니다.","stage": "폭풍이 지나간 섬","object": "지팡이 — 부러뜨려도 되는 날"},{"id": 76,"genre": "연극","work": "안티고네","character": "안티고네","axis": "신념","fortune": "규칙과 양심이 부딪히는 날. 오늘은 양심 쪽이 오래 남습니다.","stage": "성문 앞 흙바닥","object": "한 줌의 흙 — 최소한은 지킬 것"},{"id": 77,"genre": "연극","work": "오이디푸스 왕","character": "오이디푸스","axis": "진실","fortune": "알고 싶던 것, 오늘 알게 됩니다. 감당할 준비만 하세요.","stage": "세 갈래 길","object": "지팡이 — 짚고 서 있을 것"},{"id": 78,"genre": "연극","work": "메데이아","character": "메데이아","axis": "분노","fortune": "화는 정당합니다. 근데 오늘 방식이 문제가 돼요. 하루만 미루세요.","stage": "불빛이 붉은 궁전 앞","object": "봉인된 상자 — 열지 말 것"},{"id": 79,"genre": "연극","work": "고도를 기다리며","character": "블라디미르","axis": "기다림","fortune": "안 옵니다. 그래도 오늘은 기다려도 좋은 날이에요.","stage": "나무 한 그루뿐인 길","object": "모자 — 벗었다 썼다 해도 됨"},{"id": 80,"genre": "연극","work": "고도를 기다리며","character": "에스트라공","axis": "사소함","fortune": "신발만 바꿔 신어도 하루가 훨씬 낫습니다. 작은 것부터.","stage": "돌 하나와 나무 한 그루","object": "낡은 구두 — 벗어서 털 것"},{"id": 81,"genre": "연극","work": "세일즈맨의 죽음","character": "윌리 로먼","axis": "인정","fortune": "실적보다 오늘은 전화 한 통. 숫자는 당신을 안 안아줍니다.","stage": "벽이 투명해지는 집","object": "가방 — 내려놓고 앉을 것"},{"id": 82,"genre": "연극","work": "욕망이라는 이름의 전차","character": "블랑쉬","axis": "체면","fortune": "포장 그만해도 됩니다. 오늘은 조명 좀 어두워도 괜찮아요.","stage": "종이 등이 걸린 좁은 아파트","object": "종이 등 — 씌우지 말 것"},{"id": 83,"genre": "연극","work": "인형의 집","character": "노라","axis": "독립","fortune": "문 닫고 나오는 결심, 오늘 해도 늦지 않습니다.","stage": "장식이 가득한 거실","object": "현관 열쇠 — 손에 쥐고 있을 것"},{"id": 84,"genre": "연극","work": "헤다 가블러","character": "헤다","axis": "권태","fortune": "지루함이 사고를 부릅니다. 오늘은 무조건 밖으로 나가세요.","stage": "커튼이 두꺼운 응접실","object": "권총 상자 — 손대지 말 것"},{"id": 85,"genre": "연극","work": "갈매기","character": "니나","axis": "지속","fortune": "오늘 필요한 건 재능이 아니라 견디는 힘입니다. 계속하면 됩니다.","stage": "호숫가 야외무대","object": "갈매기 깃털 — 주머니에 넣을 것"},{"id": 86,"genre": "연극","work": "벚꽃 동산","character": "라네프스카야","axis": "상실","fortune": "정든 것을 파는 날. 슬퍼도 값은 제대로 받으세요.","stage": "창밖으로 벚나무가 보이는 방","object": "열쇠 꾸러미 — 넘겨줄 것"},{"id": 87,"genre": "연극","work": "바냐 아저씨","character": "소냐","axis": "인내","fortune": "오늘 아무 보상 없어도 계속하세요. 그게 결국 남습니다.","stage": "램프 하나 켜진 서재","object": "장부 — 한 줄만 더 적을 것"},{"id": 88,"genre": "연극","work": "리타 길들이기","character": "리타","axis": "배움","fortune": "오늘 등록한 강의, 생각보다 인생 바꿉니다. 질문 많이 하세요.","stage": "책이 쌓인 연구실","object": "밑줄 그은 책 — 끝까지 읽을 것"},{"id": 89,"genre": "오페라","work": "카르멘","character": "카르멘","axis": "자유","fortune": "오늘은 마음 가는 대로 해도 됩니다. 대신 약속한 건 지키고요.","stage": "붉은 커튼이 흔들리는 광장","object": "붉은 꽃 — 던지고 뒤돌아볼 것"},{"id": 90,"genre": "오페라","work": "카르멘","character": "돈 호세","axis": "집착","fortune": "떠난 마음 붙잡으려 하면 오늘 제일 크게 잃습니다.","stage": "투우장 밖 담벼락","object": "군모 — 벗고 물러설 것"},{"id": 91,"genre": "오페라","work": "토스카","character": "토스카","axis": "협상","fortune": "예술로 먹고사는 사람에게 오늘은 흥정의 날. 조건 먼저 확인하세요.","stage": "성채 옥상","object": "촛대 — 양쪽에 세워둘 것"},{"id": 92,"genre": "오페라","work": "라 트라비아타","character": "비올레타","axis": "무리","fortune": "오늘 컨디션이 신호를 보냅니다. 약속 하나는 미루세요.","stage": "샹들리에 아래 연회장","object": "동백꽃 — 시들기 전에 쉴 것"},{"id": 93,"genre": "오페라","work": "나비부인","character": "초초상","axis": "기다림","fortune": "오지 않을 답장 기다리지 마세요. 오늘은 당신이 먼저 움직일 차례.","stage": "바다가 보이는 미닫이 방","object": "망원경 — 내려놓을 것"},{"id": 94,"genre": "오페라","work": "세비야의 이발사","character": "피가로","axis": "요령","fortune": "오늘은 요령이 성실을 이깁니다. 사람 사이를 연결하세요.","stage": "골목이 얽힌 광장","object": "면도 거품솔 — 부드럽게 밀 것"},{"id": 95,"genre": "오페라","work": "돈 조반니","character": "돈 조반니","axis": "대가","fortune": "오늘 벌인 일은 반드시 청구서가 옵니다. 즐기되 기록은 남기지 마세요.","stage": "석상이 서 있는 만찬장","object": "와인잔 — 한 잔에서 멈출 것"},{"id": 96,"genre": "발레","work": "지젤","character": "지젤","axis": "용서","fortune": "용서하면 오늘 밤 잘 잡니다. 미워하는 데 쓰는 체력이 아까워요.","stage": "안개 낀 숲속 무덤가","object": "흰 백합 — 놓아둘 것"},{"id": 97,"genre": "발레","work": "백조의 호수","character": "오데트","axis": "진심","fortune": "오늘은 꾸미지 않은 쪽이 통합니다. 있는 그대로 말하세요.","stage": "달빛이 깔린 호숫가","object": "흰 깃털 — 손에 쥐고 말할 것"},{"id": 98,"genre": "발레","work": "백조의 호수","character": "오딜","axis": "가짜","fortune": "너무 완벽해 보이는 제안, 오늘은 검은 깃털을 확인하세요.","stage": "거울로 둘러싼 무도회장","object": "검은 깃털 — 뒤집어 볼 것"},{"id": 99,"genre": "발레","work": "돈키호테","character": "키트리","axis": "활력","fortune": "몸 쓰는 일이 잘 풀리는 날. 부채 들고 나가듯 당당하게 가세요.","stage": "햇빛 쨍한 광장","object": "부채 — 크게 펼칠 것"},{"id": 100,"genre": "발레","work": "호두까기인형","character": "클라라","axis": "선물","fortune": "예상 못 한 선물이 오는 날. 작아도 그냥 기쁘게 받으세요.","stage": "눈 내리는 응접실","object": "호두까기 인형 — 머리맡에 둘 것"}];

const C = {
  paper: "#EDE6D8",
  paperEdge: "#DCD2BE",
  ink: "#1A1412",
  wine: "#5A0F1A",
  wineDeep: "#3A0810",
  gold: "#B8933F",
  mute: "#8C7F6E",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap');
`;

const display = "'Gowun Batang', serif";
const body = "'Noto Sans KR', sans-serif";
const mono = "'DM Mono', monospace";

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function todayKey(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function prettyDate(key) {
  const [y, m, d] = key.split("-");
  return `${y}. ${m}. ${d}`;
}

// 같은 날은 같은 티켓. 최근 뽑은 작품은 연속으로 나오지 않도록 밀어냄.
function pickFor(dateKey, recentWorks) {
  const base = hashStr(dateKey);
  for (let step = 0; step < CHARACTERS.length; step++) {
    const c = CHARACTERS[(base + step * 37) % CHARACTERS.length];
    if (!recentWorks.includes(c.work)) return c;
  }
  return CHARACTERS[base % CHARACTERS.length];
}

function seatFor(dateKey) {
  const h = hashStr(dateKey + "seat");
  const rows = "ABCDEFGHJKLMNPQR";
  return `${rows[h % rows.length]}열 ${(h % 24) + 1}번`;
}

function showtimeFor(dateKey) {
  const h = hashStr(dateKey + "time");
  const times = ["14:00", "15:00", "16:00", "19:00", "19:30", "20:00"];
  return `${(h % 3) + 1}회차 · ${times[h % times.length]}`;
}

const STORAGE_KEY = "ticketbook:v1";

export default function TodayTicket() {
  const [phase, setPhase] = useState("curtain"); // curtain | ticket
  const [book, setBook] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [torn, setTorn] = useState(false);
  const [drag, setDrag] = useState(0);
  const [showBook, setShowBook] = useState(false);
  const startY = useRef(null);
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dateKey = todayKey();
  const recentWorks = book.slice(-6).map((b) => b.work);
  const pick = pickFor(dateKey, recentWorks);
  const alreadyTorn = book.some((b) => b.date === dateKey);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await window.storage.get(STORAGE_KEY);
        if (alive && res && res.value) setBook(JSON.parse(res.value));
      } catch (e) {
        // 보관함이 비어 있는 상태. 그대로 진행.
      }
      if (alive) setLoaded(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const save = useCallback(async (next) => {
    setBook(next);
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // 저장 실패해도 이번 세션에서는 계속 볼 수 있음.
    }
  }, []);

  const tear = useCallback(() => {
    setTorn(true);
    if (!alreadyTorn) {
      save([
        ...book,
        {
          date: dateKey,
          work: pick.work,
          character: pick.character,
          genre: pick.genre,
          axis: pick.axis,
        },
      ]);
    }
  }, [alreadyTorn, book, dateKey, pick, save]);

  const onDown = (e) => {
    if (torn) return;
    startY.current = e.clientY ?? e.touches?.[0]?.clientY;
  };
  const onMove = (e) => {
    if (torn || startY.current == null) return;
    const y = e.clientY ?? e.touches?.[0]?.clientY;
    setDrag(Math.max(0, Math.min(140, y - startY.current)));
  };
  const onUp = () => {
    if (torn) return;
    if (drag > 70) tear();
    setDrag(0);
    startY.current = null;
  };

  if (!loaded) {
    return (
      <div
        className="w-full min-h-screen flex items-center justify-center"
        style={{ background: C.wineDeep, color: C.gold, fontFamily: mono, fontSize: 12 }}
      >
        <style>{FONTS}</style>
        발권 준비 중
      </div>
    );
  }

  return (
    <div
      className="w-full min-h-screen flex flex-col items-center px-5 py-8 select-none"
      style={{
        background: `radial-gradient(120% 70% at 50% 0%, ${C.wine} 0%, ${C.wineDeep} 55%, #14060A 100%)`,
        fontFamily: body,
      }}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
    >
      <style>{FONTS}</style>

      {/* 상단 라벨 */}
      <div className="w-full max-w-sm flex items-center justify-between mb-6">
        <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.18em", color: C.gold }}>
          TODAY&apos;S CASTING
        </span>
        <button
          onClick={() => setShowBook(true)}
          className="px-3 py-1 rounded-full"
          style={{
            fontFamily: mono,
            fontSize: 11,
            color: C.paper,
            border: `1px solid rgba(237,230,216,0.35)`,
            background: "transparent",
          }}
        >
          티켓북 {book.length}
        </button>
      </div>

      {phase === "curtain" ? (
        <Curtain onOpen={() => setPhase("ticket")} reduced={reduced} />
      ) : (
        <div className="w-full max-w-sm" style={{ perspective: 1000 }}>
          {/* ── 스텁 (찢어지는 인물 조각) ── */}
          <div
            onPointerDown={onDown}
            style={{
              cursor: torn ? "default" : "grab",
              transform: torn
                ? `translateY(${reduced ? 0 : 26}px) rotate(-2.5deg)`
                : `translateY(${drag}px) rotate(${drag / 60}deg)`,
              opacity: torn ? 0 : 1,
              transition: startY.current
                ? "none"
                : reduced
                ? "opacity 200ms linear"
                : "transform 520ms cubic-bezier(.2,.9,.2,1), opacity 520ms ease",
              position: torn ? "absolute" : "relative",
              pointerEvents: torn ? "none" : "auto",
              width: torn ? "calc(100% - 40px)" : "100%",
            }}
          >
            <Stub pick={pick} />
            <Perforation />
          </div>

          {/* ── 본권 (남는 부분) ── */}
          <div
            style={{
              background: C.paper,
              borderRadius: "0 0 6px 6px",
              padding: "22px 20px 18px",
              boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
              marginTop: torn ? 0 : -1,
            }}
          >
            {torn ? <JaggedTop /> : null}

            <p
              style={{
                fontFamily: display,
                fontSize: 19,
                lineHeight: 1.7,
                color: C.ink,
                marginBottom: 20,
              }}
            >
              {pick.fortune}
            </p>

            <Row label="오늘의 무대" value={pick.stage} />
            <Row label="오늘의 오브제" value={pick.object} />

            <div
              className="flex items-end justify-between"
              style={{ marginTop: 20, paddingTop: 14, borderTop: `1px dashed ${C.paperEdge}` }}
            >
              <div style={{ fontFamily: mono, fontSize: 10.5, color: C.mute, lineHeight: 1.8 }}>
                <div>{seatFor(dateKey)}</div>
                <div>{showtimeFor(dateKey)}</div>
                <div>{prettyDate(dateKey)}</div>
              </div>
              <Barcode seed={dateKey} />
            </div>
          </div>

          <p
            className="text-center"
            style={{ fontFamily: mono, fontSize: 11, color: "rgba(237,230,216,0.55)", marginTop: 18 }}
          >
            {torn ? "조각은 티켓북에 보관했습니다" : "인물 조각을 아래로 당겨 찢으세요"}
          </p>
        </div>
      )}

      {showBook && <Book book={book} onClose={() => setShowBook(false)} />}
    </div>
  );
}

function Curtain({ onOpen, reduced }) {
  const [open, setOpen] = useState(false);
  const go = () => {
    setOpen(true);
    setTimeout(onOpen, reduced ? 0 : 620);
  };
  return (
    <button
      onClick={go}
      className="w-full max-w-sm relative overflow-hidden"
      style={{
        height: 460,
        borderRadius: 6,
        border: `1px solid rgba(184,147,63,0.35)`,
        background: C.wineDeep,
      }}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            width: "50%",
            left: i === 0 ? 0 : "50%",
            background: `repeating-linear-gradient(90deg, ${C.wine} 0px, ${C.wineDeep} 9px, ${C.wine} 20px)`,
            transform: open ? `translateX(${i === 0 ? "-102%" : "102%"})` : "translateX(0)",
            transition: reduced ? "none" : "transform 620ms cubic-bezier(.65,0,.35,1)",
            boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)",
          }}
        />
      ))}
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 42,
          fontFamily: mono,
          fontSize: 11.5,
          letterSpacing: "0.2em",
          color: C.gold,
          zIndex: 2,
        }}
      >
        탭하면 막이 오릅니다
      </span>
    </button>
  );
}

function Stub({ pick }) {
  return (
    <div
      style={{
        background: C.paper,
        borderRadius: "6px 6px 0 0",
        boxShadow: "0 -4px 24px rgba(0,0,0,0.3)",
        overflow: "hidden",
      }}
    >
      {/* 인물 이미지 슬롯 — pick.image 가 있으면 사진, 없으면 핀조명 타이포 */}
      <div
        style={{
          position: "relative",
          height: 250,
          background: `radial-gradient(70% 55% at 50% 32%, rgba(184,147,63,0.28) 0%, rgba(58,8,16,0.9) 55%, #14060A 100%)`,
          display: "flex",
          alignItems: "flex-end",
          padding: "0 18px 18px",
        }}
      >
        {/* public/tickets/001.png 이 있으면 깔리고, 없으면 자동으로 사라집니다 */}
        <img
          src={`/tickets/${String(pick.id).padStart(3, "0")}.png`}
          alt=""
          aria-hidden="true"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            const scrim = e.currentTarget.nextElementSibling;
            if (scrim) scrim.style.display = "none";
          }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 22%",
          }}
        />
        {/* 사진 위 글씨가 읽히도록 어둡게 깔아주는 층 */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(20,6,10,0.55) 0%, rgba(20,6,10,0.15) 40%, rgba(20,6,10,0.88) 100%)",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: "0.16em",
            color: "rgba(237,230,216,0.6)",
          }}
        >
          {pick.genre.toUpperCase()}
        </span>
        <span
          style={{
            position: "absolute",
            top: 16,
            left: 18,
            writingMode: "vertical-rl",
            fontFamily: display,
            fontSize: 13,
            letterSpacing: "0.08em",
            color: "rgba(237,230,216,0.75)",
            maxHeight: 150,
          }}
        >
          {pick.work}
        </span>
        <div>
          <div
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.2em",
              color: C.gold,
              marginBottom: 6,
            }}
          >
            ROLE
          </div>
          <div
            style={{
              fontFamily: display,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: 1.1,
              color: C.paper,
            }}
          >
            {pick.character}
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between"
        style={{ padding: "12px 18px 14px" }}
      >
        <span style={{ fontFamily: body, fontSize: 12.5, color: C.mute }}>
          오늘 당신이 맡은 배역
        </span>
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            color: C.wine,
            border: `1px solid rgba(90,15,26,0.4)`,
            borderRadius: 999,
            padding: "2px 9px",
          }}
        >
          {pick.axis}
        </span>
      </div>
    </div>
  );
}

function Perforation() {
  return (
    <div style={{ position: "relative", background: C.paper, height: 16 }}>
      <div
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          top: "50%",
          borderTop: `1.5px dashed ${C.paperEdge}`,
        }}
      />
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: "50%",
            [i === 0 ? "left" : "right"]: -9,
            width: 18,
            height: 18,
            marginTop: -9,
            borderRadius: "50%",
            background: "#2A0A11",
          }}
        />
      ))}
    </div>
  );
}

function JaggedTop() {
  return (
    <div
      style={{
        height: 9,
        marginTop: -22,
        marginLeft: -20,
        marginRight: -20,
        marginBottom: 14,
        background: C.paper,
        WebkitMaskImage:
          "repeating-linear-gradient(90deg, transparent 0 3px, #000 3px 6px), linear-gradient(#000,#000)",
        maskImage:
          "repeating-linear-gradient(90deg, transparent 0 3px, #000 3px 6px), linear-gradient(#000,#000)",
        opacity: 0.9,
      }}
    />
  );
}

function Row({ label, value }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div
        style={{
          fontFamily: mono,
          fontSize: 9.5,
          letterSpacing: "0.18em",
          color: C.gold,
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div style={{ fontFamily: body, fontSize: 13.5, lineHeight: 1.6, color: C.ink }}>
        {value}
      </div>
    </div>
  );
}

function Barcode({ seed }) {
  const h = hashStr(seed);
  const bars = Array.from({ length: 28 }, (_, i) => ((h >> i % 24) % 3) + 1);
  return (
    <div className="flex items-end" style={{ gap: 2, height: 34 }}>
      {bars.map((w, i) => (
        <div key={i} style={{ width: w, height: "100%", background: C.ink, opacity: 0.85 }} />
      ))}
    </div>
  );
}

function Book({ book, onClose }) {
  const items = [...book].reverse();
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: "rgba(12,4,7,0.96)", padding: "26px 20px" }}
    >
      <div className="flex items-center justify-between mb-5">
        <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.18em", color: C.gold }}>
          TICKET BOOK · {book.length}
        </span>
        <button
          onClick={onClose}
          style={{ fontFamily: mono, fontSize: 12, color: C.paper }}
        >
          닫기
        </button>
      </div>

      {items.length === 0 ? (
        <p style={{ fontFamily: body, fontSize: 13.5, color: "rgba(237,230,216,0.7)", lineHeight: 1.8 }}>
          아직 모은 조각이 없습니다.
          <br />
          오늘의 인물 조각을 찢으면 여기에 쌓입니다.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 overflow-y-auto">
          {items.map((b) => (
            <div
              key={b.date}
              style={{
                background: `radial-gradient(80% 60% at 50% 30%, rgba(184,147,63,0.22) 0%, rgba(58,8,16,0.95) 60%, #14060A 100%)`,
                border: `1px solid rgba(184,147,63,0.25)`,
                borderRadius: 4,
                padding: "14px 12px",
                minHeight: 108,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontFamily: mono, fontSize: 9, color: "rgba(237,230,216,0.55)" }}>
                {prettyDate(b.date)}
              </span>
              <div>
                <div style={{ fontFamily: display, fontSize: 19, color: C.paper, lineHeight: 1.2 }}>
                  {b.character}
                </div>
                <div style={{ fontFamily: body, fontSize: 11, color: "rgba(237,230,216,0.6)", marginTop: 3 }}>
                  {b.work}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
