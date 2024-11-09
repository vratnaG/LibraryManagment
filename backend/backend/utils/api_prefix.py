from django.urls import path, include
from django.apps import apps

def add_api_prefix(apps: [], prefix: str) -> []:
    """
    Dynamically add prefix to all app URLs.
    """
    urlpatterns = []
    for app in apps:
        # Construct the path prefix for each app
        prefix = f'{prefix}/{app.lower()}/'  # Adjust the prefix structure as needed
        app_urls = path(prefix, include(f'{app}.urls'))
        urlpatterns.append(app_urls)

    return urlpatterns
