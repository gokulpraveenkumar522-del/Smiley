from django.shortcuts import redirect


def smiley_canvas(request):
    return redirect('/static/smiley.html')
