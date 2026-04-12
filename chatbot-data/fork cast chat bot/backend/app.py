from flask import Flask, request, jsonify

app = Flask(__name__)


def contains_any(text: str, keywords: list[str]) -> bool:
    return any(k in text for k in keywords)


def generate_reply(user_text: str) -> str:
    text = (user_text or "").strip().lower()

    # Specialized answers for predefined quick-reply phrases
    # These map the exact user intents used by the frontend suggestion chips
    if contains_any(text, ["i want to donate food", "how do i list surplus food", "how to list surplus food", "how do i list surplus"]):
        return (
            "To list surplus food: 1) Open ‘New Listing’, 2) add title, quantity/servings, pickup window, and location, "
            "3) add freshness/expiry tags (e.g., ‘Safe to eat for 6 hours’), 4) post. You can edit or remove the listing from ‘My Listings’."
        )

    if contains_any(text, ["edit or remove a listing", "edit listing", "remove listing"]):
        return (
            "Open ‘My Listings’, select the listing, then choose ‘Edit’ to update details or ‘Remove’ to unlist it."
        )

    if contains_any(text, ["add freshness/expiry tags", "freshness tags", "expiry tags", "what do freshness tags mean"]):
        return (
            "Freshness/expiry tags indicate safe consumption time (e.g., ‘Safe for 6 hours’). Add them when posting so seekers and volunteers can plan safely."
        )

    if contains_any(text, ["what’s available now", "whats available now", "available now", "show me today’s surplus", "show me today's surplus"]):
        return (
            "Tap ‘Browse’ to see nearby surplus right now. Use filters for distance, freshness, dietary tags, and pickup window."
        )

    if contains_any(text, ["filter by distance"]):
        return (
            "In ‘Browse’, use the distance filter (e.g., 1–10 km) to limit results to your preferred radius."
        )

    if contains_any(text, ["show hostel canteen items", "hostel canteen"]):
        return (
            "Open ‘Browse’ and use tags/filters to show listings marked with your hostel canteen."
        )

    if contains_any(text, ["set pickup window"]):
        return (
            "When creating a listing, set a pickup window under Time. Seekers can claim a slot inside that window."
        )

    if contains_any(text, ["how do pickups work", "show me how pickups work"]):
        return (
            "When a listing is ready, seekers/volunteers claim a slot and receive a QR code. Show the QR at pickup for verification; missed slots reopen to others."
        )

    if contains_any(text, ["how are volunteers notified"]):
        return (
            "Volunteers are notified when new listings match their area and time. They can accept pickups and get route details instantly."
        )

    if contains_any(text, ["what is the qr code for", "qr code"]):
        return (
            "The QR code verifies pickups at the location and time window, helping prevent misuse and track successful transfers."
        )

    if contains_any(text, ["reschedule a pickup", "miss my pickup"]):
        return (
            "If you miss your slot, the listing reopens for others. You can request another slot from the listing page if time remains."
        )

    if contains_any(text, ["food safety guidelines"]):
        return (
            "We follow basic food safety: rapid cooling, covered storage, and timestamping. Consume within the listed safe window and report any concerns."
        )

    if contains_any(text, ["report unsafe listing", "report a listing"]):
        return (
            "Open the listing, tap ‘Report’, add a brief note and (optionally) a photo. Our team reviews swiftly and may contact the donor or remove the listing."
        )

    if contains_any(text, ["show impact dashboard"]):
        return (
            "Open ‘Impact’ to see daily rescues, people served, and CO₂e avoided. Switch to weekly/monthly for trends."
        )

    if contains_any(text, ["co2e avoided details", "co₂e avoided details", "carbon details"]):
        return (
            "CO₂e avoided is estimated from standard factors for diverted food waste and transport saved. Details are shown per listing and in Impact."
        )

    if contains_any(text, ["share my contribution"]):
        return (
            "From ‘Impact’, tap ‘Share’ to post your rescues and CO₂e avoided to social platforms."
        )

    if contains_any(text, ["log post-event leftovers", "post-event leftovers"]):
        return (
            "Use ‘Post-Event’ to quickly log leftovers with bulk quantities and time slots after events."
        )

    if contains_any(text, ["connect campus calendar"]):
        return (
            "Connect your campus calendar in Settings to auto-suggest pickup windows and notify volunteers after events."
        )

    if contains_any(text, ["suggest pickup windows"]):
        return (
            "We suggest pickup windows based on typical mealtimes, event end-times, and volunteer availability in your area."
        )

    if contains_any(text, ["what is disaster mode"]):
        return (
            "Disaster Mode simplifies verification, enables bulk pickups, and prioritizes routing to shelters and high-need zones."
        )

    if contains_any(text, ["how to route to shelters"]):
        return (
            "In Disaster Mode, routes prioritize shelters and high-need zones first, coordinating with verified NGOs."
        )

    if contains_any(text, ["bulk pickups help"]):
        return (
            "Bulk pickups allow moving large quantities quickly with simplified check-ins and coordinated volunteer teams."
        )

    if contains_any(text, ["sign up as volunteer"]):
        return (
            "Open ‘Volunteer Hub’ to sign up. Set your area and time windows to receive matching pickup notifications."
        )

    if contains_any(text, ["how matching works"]):
        return (
            "We match by proximity, pickup windows, and freshness limits. Volunteers see best-fit listings first."
        )

    if contains_any(text, ["ngo registration steps", "ngos register"]):
        return (
            "NGOs can register from ‘Volunteer Hub’ or our website to receive large or recurring donations."
        )

    if contains_any(text, ["make a micro-donation", "donate money", "upi", "minimum donation", "razorpay"]):
        return (
            "Use ‘Donate’ to contribute via UPI or cards. Small donations help cover transport and storage."
        )

    if contains_any(text, ["how funds are used", "how my donation is used"]):
        return (
            "We publish transparent summaries of transport, storage, and operations funded by donations in the Impact section."
        )

    if contains_any(text, ["get a receipt", "receipt"]):
        return (
            "Receipts are available instantly after donation and can be downloaded from ‘Donations’ in Settings."
        )

    if contains_any(text, ["how to earn badges", "badge tiers info", "forkcast badges", "bronze", "silver", "gold"]):
        return (
            "You earn badges for listings posted, pickups completed, and verified impact milestones. Bronze/Silver/Gold reflect sustained impact."
        )

    if contains_any(text, ["share badges to linkedin", "share achievements"]):
        return (
            "From your profile or Impact, tap ‘Share badge’ to post directly to LinkedIn."
        )

    if contains_any(text, ["is forkcast free", "free"]):
        return (
            "ForkCast is free for users."
        )

    if contains_any(text, ["can other colleges use it", "other colleges"]):
        return (
            "Yes, ForkCast can be deployed to other colleges and communities."
        )

    if contains_any(text, ["how does ai decide", "how ai decide"]):
        return (
            "AI prioritizes safety, timing, and proximity; admins can review edge cases for quality and fairness."
        )

    if contains_any(text, ["reset my password", "reset password"]):
        return (
            "From the login screen, tap ‘Forgot password’ to reset with your campus email/ID."
        )

    if contains_any(text, ["delete my account", "delete account"]):
        return (
            "Go to Settings > Privacy > Delete Account. You can export your data before deletion."
        )

    if contains_any(text, ["sign in options", "sign in", "login"]):
        return (
            "Sign in with your campus email/ID. Single sign-on options may be available for your institution."
        )

    if contains_any(text, ["what data do you collect", "privacy", "data", "retention"]):
        return (
            "We collect minimal data to coordinate pickups (contact and location during active listings). You can request deletion anytime."
        )

    if contains_any(text, ["request data deletion", "data deletion"]):
        return (
            "Request deletion from Settings > Privacy. We’ll remove personal data except minimal logs required by law."
        )

    if contains_any(text, ["privacy settings"]):
        return (
            "Open Settings > Privacy to adjust data collection, retention preferences, and account visibility."
        )

    if contains_any(text, ["mute categories", "pause all notifications", "manage notification settings", "turn off notifications"]):
        return (
            "In Settings > Notifications, mute specific categories (new listings, pickup reminders, impact summaries) or pause all notifications temporarily."
        )

    if contains_any(text, ["include a note", "review timelines"]):
        return (
            "When reporting, include a short note. Most reports are reviewed within 24 hours; severe safety issues are prioritized sooner."
        )

    if contains_any(text, ["enable high-contrast"]):
        return (
            "Turn on High Contrast in Settings > Accessibility for improved readability."
        )

    if contains_any(text, ["screen reader support", "screen reader"]):
        return (
            "ForkCast supports screen readers with labeled controls and logical navigation order."
        )

    if contains_any(text, ["language options", "hindi", "english"]):
        return (
            "Multilingual UI is rolling out. Tell us your preferred languages to help prioritize."
        )

    if contains_any(text, ["contact support", "email support@forkcast.app", "response time", "helpdesk", "support"]):
        return (
            "Contact support via Settings > Help or email support@forkcast.app. Typical response time is under 24 hours."
        )

    # 1) Greeting & Onboarding
    if contains_any(text, ["hi", "hello", "hey"]) or contains_any(text, ["who are you", "what can you do", "how do i use forkcast", "real person"]):
        return (
            "Hi! I’m the ForkCast helper. I can help you donate surplus food, find available food nearby, "
            "coordinate pickups with volunteers/NGOs, track impact, and answer questions about safety, events, and more. "
            "Try: ‘I want to donate food’ or ‘What’s available now?’"
        )

    # 2) Food Listing (donor)
    if contains_any(text, ["donate food", "list surplus", "upload food", "provide for listing", "tag", "edit listing", "remove listing","list food"]):
        return (
            "To list surplus food: 1) Open ‘New Listing’, 2) add title, quantity/servings, pickup window, and location, "
            "3) add freshness/expiry tags (e.g., ‘Safe to eat for 6 hours’), 4) post. You can edit or remove the listing from ‘My Listings’."
        )

    # 3) Food Availability (seeker)
    if contains_any(text, ["what food is available", "show me today’s surplus", "today’s surplus", "available right now", "hostel canteen", "where can i pick up", "how much food is listed"]):
        return (
            "Tap ‘Browse’ to see what’s available now near you. Filter by distance, freshness, dietary tags, or pickup window. "
            "For hostel canteen items, look for listings with your hostel tag."
        )

    # 4) Pickup & Coordination
    if contains_any(text, ["volunteers get notified", "pick up now", "ready for pickup", "miss my pickup", "qr code"]):
        return (
            "Volunteers/NGOs are notified when new listings match their area and time. When a listing is ready, you’ll see a QR code. "
            "Show it at pickup for verification. If you miss your slot, the listing reopens for others or you can request another slot."
        )

    # 5) Food Safety & Quality
    if contains_any(text, ["safe to eat", "how long", "expires", "spoiled", "freshness"]):
        return (
            "Listings include freshness tags and an estimated ‘Safe to eat for X hours’. We ask donors to cool, store, and time-stamp items properly. "
            "If a listing looks unsafe, report it. When in doubt, don’t consume."
        )

    # 6) Analytics & Impact
    if contains_any(text, ["food waste saved", "carbon footprint", "people were served", "monthly stats", "donation help the environment", "impact"]):
        return (
            "Open ‘Impact’ to see daily rescues, people served, and CO₂e avoided. You can view weekly/monthly charts and share your contribution."
        )

    # 7) Event Integration
    if contains_any(text, ["finished an event", "log leftover", "reminders after events", "connect with campus events"]):
        return (
            "After events, you can quickly log leftovers via ‘Post-Event’. Connect your campus calendar to auto-suggest pickup windows and volunteers."
        )

    # 8) Disaster Mode
    if contains_any(text, ["disaster", "emergency", "bulk pickup", "priority in disaster"]):
        return (
            "In emergencies, ForkCast switches to Disaster Mode: bulk pickups, simplified verification, and priority routing to shelters and high-need zones."
        )

    # 9) Volunteer & NGO Support
    if contains_any(text, ["become a volunteer", "rewards as a volunteer", "volunteers assigned", "ngos register", "matchmaking with donors"]):
        return (
            "Volunteers can sign up in ‘Volunteer Hub’. We match pickups by location and time windows. NGOs can register to receive large/bulk listings. "
            "Volunteers earn points and recognition for completed pickups."
        )

    # 10) Donations & Payments
    if contains_any(text, ["donate money", "upi", "minimum donation", "transportation costs", "how my donation is used", "razorpay"]):
        return (
            "You can make micro-donations (UPI, cards) to support transport and storage. We show transparent usage summaries and receipts for your records."
        )

    # 11) Gamification & Badges
    if contains_any(text, ["forkcast badges", "bronze", "silver", "gold", "share achievements", "rewards for saving food"]):
        return (
            "Earn badges for donations, pickups, and impact milestones. Share badges to LinkedIn with one tap. Higher tiers reflect sustained impact."
        )

    # 12) General FAQs
    if contains_any(text, ["who built", "only for our campus", "other colleges", "free", "how does ai decide"]):
        return (
            "ForkCast was built to reduce campus food waste. It’s free for users and can be deployed to other colleges. "
            "AI prioritizes safety, timing, and proximity; admins can review edge cases."
        )

    # Extra helpful FAQs
    if contains_any(text, ["account", "sign in", "login", "reset password", "delete account"]):
        return (
            "Use your campus email/ID to sign in. You can reset your password from the login screen and delete your account from Settings > Privacy."
        )

    if contains_any(text, ["privacy", "data", "what data do you collect", "retention"]):
        return (
            "We collect minimal data needed to coordinate pickups (e.g., contact and location during active listings). You can request data deletion anytime."
        )

    if contains_any(text, ["notifications", "mute", "turn off notifications"]):
        return (
            "Manage notifications in Settings. You can mute categories (new listings, pickup reminders, impact summaries) or pause all notifications."
        )

    if contains_any(text, ["report", "inappropriate", "fake", "issue with listing"]):
        return (
            "Open any listing and tap ‘Report’. Include a short note; our team reviews quickly and may contact the donor or remove the listing."
        )

    if contains_any(text, ["accessibility", "screen reader", "language", "hindi", "english"]):
        return (
            "We support screen readers and high-contrast themes. Multilingual UI is rolling out; tell us your preferred languages to prioritize."
        )

    if contains_any(text, ["contact", "support", "helpdesk", "email"]):
        return (
            "Contact support via Settings > Help, or email support@forkcast.app. Typical response time is under 24 hours."
        )

    if not text:
        return "I’m here to help with donating, finding food, pickups, and more. Try asking a question."

    # Fallback
    return (
        "I didn’t fully get that. I can help with donating food, current availability, pickups, safety, impact, events, and more. "
        "Try: ‘I want to donate food’ or ‘Show me today’s surplus food’."
    )


@app.post("/chat")
def chat():
    data = request.get_json(silent=True) or {}
    user_message = data.get("message", "")
    reply = generate_reply(user_message)
    return jsonify({"reply": reply})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)


