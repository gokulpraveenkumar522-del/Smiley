from django.contrib import admin
from django.urls import path
from canvas_app import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.smiley_canvas, name='smiley_canvas'),
    path('smiley.html', views.smiley_canvas, name='smiley'),
]
