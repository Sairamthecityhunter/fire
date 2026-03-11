from django.urls import path
from . import views

app_name = 'analytics'

urlpatterns = [
    # Public analytics (no auth required)
    path('public/stats/', views.PublicStatsView.as_view(), name='public-stats'),
    
    # General analytics
    path('stats/', views.StatsView.as_view(), name='stats'),
    path('dashboard/', views.DashboardView.as_view(), name='dashboard'),
    
    # Video analytics
    path('videos/<uuid:video_id>/stats/', views.VideoStatsView.as_view(), name='video-stats'),
    
    # Creator analytics
    path('creators/<uuid:creator_id>/stats/', views.CreatorStatsView.as_view(), name='creator-stats'),
    
    # Platform analytics
    path('platform/overview/', views.PlatformOverviewView.as_view(), name='platform-overview'),
    path('platform/users/', views.PlatformUsersView.as_view(), name='platform-users'),
    path('platform/content/', views.PlatformContentView.as_view(), name='platform-content'),
    path('platform/revenue/', views.PlatformRevenueView.as_view(), name='platform-revenue'),
] 