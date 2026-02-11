"""
@shared_task(name='any_name')
def add(x, y): # add.delay(10, 20)
    return x + y

@shared_task(bind=True, max_retries=3) 
def fetch_data(self, url): # fetch_data.delay("http://example.com/api/data")
    try:
        response = requests.get(url)
        return response.json()
    except Exception as exc:
        self.retry(exc=exc, countdown=2**self.request.retries)
    

Execution Methods:
--> Using `delay`:
        add.delay(10, 20)

--> Using `apply_async`:
        fetch_data.apply_async(eta= django.utils.timezone.now() + datetime.timedelta(seconds=30))
        fetch_data.apply_async(countdown=10) # Executes after 10 seconds
"""
from celery import shared_task
from common.helpers import send_email
from django.conf import settings
# Create your tasks here.

@shared_task(name='send_verification_link')
def send_verification_link(username, email, uuid):
    subject = "Verify Account at Locify"
    verification_link = settings.FRONTEND_DOMAIN + '/verify-account/' + str(uuid)
    ctx ={
        "username": username,
        "email": email,
        "verification_link" : verification_link,
    }
    template_path = "email_templates/verification_link.html"
    recipient_list = [email,]
    return send_email(subject, ctx,template_path, recipient_list)

@shared_task(name='send_reset_password_link')
def send_reset_password_link(username, email, uuid):
    subject = "Reset Password of Account at Locify"
    reset_password_link = settings.FRONTEND_DOMAIN + '/reset-password/' + str(uuid)
    ctx ={
        "username": username,
        "email": email,
        "reset_password_link" : reset_password_link,
    }
    template_path = "email_templates/reset_password_link.html"
    recipient_list = [email,]
    return send_email(subject, ctx,template_path, recipient_list)