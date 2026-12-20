from django.shortcuts import render


def smiley_canvas(request):
    return render(request, 'smiley.html')
