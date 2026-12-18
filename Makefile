.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1973 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1973 demo
grafico:
	./bin/ara1973 grafico assets/grafico.svg
serve:
	./bin/ara1973 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1973 grafico /tmp/ara1973-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1973-grafico-check.svg
	./bin/ara1973 demo > /dev/null
	./bin/ara1973 olive exemplo/olive.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
