const invite = document.querySelector("[data-invite-expires]");
if (invite && Date.now() >= Date.parse(invite.dataset.inviteExpires)) {
  invite.hidden = true;
  document.querySelector(".invite-expired").hidden = false;
}
