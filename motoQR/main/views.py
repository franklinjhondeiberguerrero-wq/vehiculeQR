from django.shortcuts import render, redirect


def main(request, nickname=None):
    if request.method == "GET":
        CONTEXTO_SERVER = {
            "nickname": nickname,
        }
        return render(request, "index.html", CONTEXTO_SERVER)
    if request.method == "POST":
        pass

    return redirect("login:to_login")
