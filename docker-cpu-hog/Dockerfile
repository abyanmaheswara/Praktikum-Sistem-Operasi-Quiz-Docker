FROM alpine:latest

RUN apk add --no-cache gcc musl-dev

WORKDIR /src

COPY loop.c mem-hog.c fork-bomb.c ./

RUN gcc -o loop loop.c && \
    gcc -o mem-hog mem-hog.c && \
    gcc -o fork-bomb fork-bomb.c

CMD ["./loop"]