# make build            dựng web vào dist/
# make preview          dựng web rồi mở server xem thử (Ctrl+C để tắt)
# make preview PORT=8000   dùng cổng khác khi cổng 4321 đang bận
# make deploy-thu       đưa lên link tạm của Firebase, web chính không đổi
# make deploy           đưa lên web chính (firebase tự dựng lại web trước)
PORT ?= 4321

.DEFAULT_GOAL := build
.PHONY: build preview deploy deploy-thu co-project

co-project:
	@test -f .firebaserc || { echo "Chưa chọn project. Chạy: firebase login, rồi firebase use --add"; exit 1; }

deploy-thu: co-project
	firebase hosting:channel:deploy thu

deploy: co-project
	firebase deploy --only hosting

build:
	node build.mjs

preview: build
	@echo "Mở http://localhost:$(PORT)"
	python3 -m http.server $(PORT) --bind 127.0.0.1 --directory dist
