/**
 * Software Developer: Donemmynaija Digital Broadcast
 * Project: Yank Smart Link Autoplay YouTube Player & Platform Redirects
 * Track: "Yenk" by Poundz Muzik (YouTube ID: 0tfzSyzFp6w)
 */

const Donemmynaija_youtubeVideoId = "0tfzSyzFp6w";

const Donemmynaija_platformLinks = {
  itunes: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cHM6Ly9nZW8uaXR1bmVzLmFwcGxlLmNvbS9uZy9hbGJ1bS95ZW5rLXNpbmdsZS82ODM4OTIwNTc0P2FwcD1pdHVuZXMmbHM9MSZjdD1GRk1fYzM2N2ZiNTY1NzljYTA0YTc0ODA0YTVhY2M5MDMzNzYmYXQ9MTFscVFFIiwic3J2YyI6Iml0dW5lcyIsInByb2R1Y3QiOiJzbWFydGxpbmsiLCJzaG9ydElkIjoiMjI1MjEyMzIxNTE1IiwiaXNBdXRob3JpemF0aW9uUmVxdWlyZWQiOmZhbHNlLCJvd25lciI6IjViOWIxZGYwMTIwMDAwMDM4ZTUyMWNlMiIsImFyIjoiNmIwNzBmMjcyYjAwMDAwZjAwZDk4MWYwIiwiaXNTaG9ydExpbmsiOmZhbHNlLCJuYXRpdmUiOmZhbHNlfQ",
  apple: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cHM6Ly9nZW8ubXVzaWMuYXBwbGUuY29tL25nL2FsYnVtL3llbmstc2luZ2xlLzY4Mzg5MjA1NzQ_YXBwPW11c2ljJmxzPTEmY3Q9RkZNXzUwYTQ1YWMxZWIwMDg2YTNiM2RmNTc3N2RiNDcxZDA1JmF0PTExbHFRRSIsInNydmMiOiJhcHBsZSIsInByb2R1Y3QiOiJzbWFydGxpbmsiLCJzaG9ydElkIjoiMjI1MjEyMzIxNTE1IiwiaXNBdXRob3JpemF0aW9uUmVxdWlyZWQiOmZhbHNlLCJvd25lciI6IjViOWIxZGYwMTIwMDAwMDM4ZTUyMWNlMiIsImFyIjoiNmIwNzBmMjcyYjAwMDAwZjAwZDk4MWYwIiwiaXNTaG9ydExpbmsiOmZhbHNlLCJuYXRpdmUiOmZhbHNlfQ",
  tidal: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cDovL3d3dy50aWRhbC5jb20vYWxidW0vNTgyMDE1MDM1Iiwic3J2YyI6InRpZGFsIiwicHJvZHVjdCI6InNtYXJ0bGluayIsInNob3J0SWQiOiIyMjUyMTIzMjE1MTUiLCJpc0F1dGhvcml6YXRpb25SZXF1aXJlZCI6ZmFsc2UsIm93bmVyIjoiNWI5YjFkZjAxMjAwMDAwMzhlNTIxY2UyIiwiYXIiOiI2YjA3MGYyNzJiMDAwMDBmMDBkOTgxZjAiLCJpc1Nob3J0TGluayI6ZmFsc2UsIm5hdGl2ZSI6ZmFsc2V9",
  deezer: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cHM6Ly93d3cuZGVlemVyLmNvbS9hbGJ1bS8xMTU0ODU4MTIxIiwic3J2YyI6ImRlZXplciIsInByb2R1Y3QiOiJzbWFydGxpbmsiLCJzaG9ydElkIjoiMjI1MjEyMzIxNTE1IiwiaXNBdXRob3JpemF0aW9uUmVxdWlyZWQiOmZhbHNlLCJvd25lciI6IjViOWIxZGYwMTIwMDAwMDM4ZTUyMWNlMiIsImFyIjoiNmIwNzBmMjcyYjAwMDAwZjAwZDk4MWYwIiwiaXNTaG9ydExpbmsiOmZhbHNlLCJuYXRpdmUiOmZhbHNlfQ",
  anghami: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cHM6Ly9wbGF5LmFuZ2hhbWkuY29tL2FsYnVtLzExMDU2MDExODI_cmVmZXI9ZmVhdHVyZWZtJmZmbT1GRk1fOWY4OWJjZDEzZjRiNjdiNTI2MDkyYTQ2OWYxMDk2NDIiLCJzcnZjIjoiYW5naGFtaSIsInByb2R1Y3QiOiJzbWFydGxpbmsiLCJzaG9ydElkIjoiMjI1MjEyMzIxNTE1IiwiaXNBdXRob3JpemF0aW9uUmVxdWlyZWQiOmZhbHNlLCJvd25lciI6IjViOWIxZGYwMTIwMDAwMDM4ZTUyMWNlMiIsImFyIjoiNmIwNzBmMjcyYjAwMDAwZjAwZDk4MWYwIiwiaXNTaG9ydExpbmsiOmZhbHNlLCJuYXRpdmUiOmZhbHNlfQ",
  boomplay: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cHM6Ly93d3cuYm9vbXBsYXkuY29tL2FsYnVtcy8xNDU2MDkwNzI_c3JNb2RlbD1vcGVuYXBpX2ZlYXR1cmVmbSZmZm09RkZNXzIyMTBhYzcyODRkZDAxYTEwYzA4ZDNjZjJkMmU2NGViIiwic3J2YyI6ImJvb21wbGF5IiwicHJvZHVjdCI6InNtYXJ0bGluayIsInNob3J0SWQiOiIyMjUyMTIzMjE1MTUiLCJpc0F1dGhvcml6YXRpb25SZXF1aXJlZCI6ZmFsc2UsIm93bmVyIjoiNWI5YjFkZjAxMjAwMDAwMzhlNTIxY2UyIiwiYXIiOiI2YjA3MGYyNzJiMDAwMDBmMDBkOTgxZjAiLCJpc1Nob3J0TGluayI6ZmFsc2UsIm5hdGl2ZSI6ZmFsc2V9",
  youtube: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cHM6Ly93d3cueW91dHViZS5jb20vcGxheWxpc3Q_bGlzdD1PTEFLNXV5X21vaWJKVUlNZHc1SG01NWJobTdKbHEwaUpQV2d0OExtNCZzcmM9RkZNJmxpZD0wMDAwMDAwMC02YjA3LTBmMmEtMzgwMC0wMDBkMDBiMzk4YTQmY2lkPWVlZjI2N2Y2LTNmNTEtNWQ0Ni1hNzE3LTcxMWFjMTJiY2Y3NiIsInNydmMiOiJ5b3V0dWJlIiwicHJvZHVjdCI6InNtYXJ0bGluayIsInNob3J0SWQiOiIyMjUyMTIzMjE1MTUiLCJpc0F1dGhvcml6YXRpb25SZXF1aXJlZCI6ZmFsc2UsIm93bmVyIjoiNWI5YjFkZjAxMjAwMDAwMzhlNTIxY2UyIiwiYXIiOiI2YjA3MGYyNzJiMDAwMDBmMDBkOTgxZjAiLCJpc1Nob3J0TGluayI6ZmFsc2UsIm5hdGl2ZSI6ZmFsc2V9",
  spotify: "https://api.ffm.to/sl/e/c/225212321515?cd=eyJ1YSI6eyJ1YSI6Ik1vemlsbGEvNS4wIChXaW5kb3dzIE5UIDEwLjA7IFdpbjY0OyB4NjQ7IHJ2OjE2MS4wKSBHZWNrby8yMDEwMDEwMSBGaXJlZm94LzE2MS4wIiwiYnJvd3NlciI6eyJuYW1lIjoiRmlyZWZveCIsInZlcnNpb24iOiIxNjEuMCIsIm1ham9yIjoiMTYxIn0sImNwdSI6eyJhcmNoaXRlY3R1cmUiOiJhbWQ2NCJ9LCJkZXZpY2UiOnt9LCJlbmdpbmUiOnsibmFtZSI6IkdlY2tvIiwidmVyc2lvbiI6IjE2MS4wIn0sIm9zIjp7Im5hbWUiOiJXaW5kb3dzIiwidmVyc2lvbiI6IjEwIn19LCJjbGllbnQiOnsicmlkIjoiYmI5NWFkNDAtMDZmOC00ZGRmLWFlZTgtMWFhMjQ5Nzg2M2IyIiwic2lkIjoiMjdlMzkwMWItOTg5YS00OWQxLWJiNDQtNmM3MDhhNWY4ZTNlIiwiaXAiOiIxMDUuMTEzLjYwLjM3IiwicmVmIjoiIiwiaG9zdCI6Im9uZXJwbS5saW5rIiwibGFuZyI6ImVuLVVTIiwiaXBDb3VudHJ5IjoiTkcifSwiaXNXZWJwU3VwcG9ydGVkIjpmYWxzZSwiZ2RwckVuZm9yY2UiOmZhbHNlLCJjb3VudHJ5Q29kZSI6Ik5HIiwiaXNCb3QiOmZhbHNlLCJ1c2VBZmYiOiJvcmlnaW4iLCJ2aWQiOiI2Y2RkMDBjNy1lNDBlLTRiYmItOGVhMy02MDQ4Y2FiODY2OTkiLCJpZCI6IjZiMDcwZjJhMzgwMDAwMGQwMGIzOThhNCIsInBydiI6ZmFsc2UsImlzUHJlUiI6ZmFsc2UsInR6byI6bnVsbCwiY2giOm51bGwsImFuIjpudWxsLCJkZXN0VXJsIjoiaHR0cHM6Ly9vcGVuLnNwb3RpZnkuY29tL2FsYnVtLzNiZG1PZUZvd3FyeHN1WmlxWXFGc0YiLCJzcnZjIjoic3BvdGlmeSIsInByb2R1Y3QiOiJzbWFydGxpbmsiLCJzaG9ydElkIjoiMjI1MjEyMzIxNTE1IiwiaXNBdXRob3JpemF0aW9uUmVxdWlyZWQiOmZhbHNlLCJvd25lciI6IjViOWIxZGYwMTIwMDAwMDM4ZTUyMWNlMiIsImFyIjoiNmIwNzBmMjcyYjAwMDAwZjAwZDk4MWYwIiwiaXNTaG9ydExpbmsiOmZhbHNlLCJuYXRpdmUiOmZhbHNlfQ"
};

let Donemmynaija_ytPlayerInstance = null;
let Donemmynaija_isVideoPlaying = false;

const Donemmynaija_syncPlayPauseIcons = (Donemmynaija_playing) => {
  const Donemmynaija_playIcon = document.getElementById('Donemmynaija_playIcon');
  const Donemmynaija_pauseIcon = document.getElementById('Donemmynaija_pauseIcon');
  Donemmynaija_isVideoPlaying = Donemmynaija_playing;

  if (Donemmynaija_playing) {
    Donemmynaija_playIcon.classList.add('Donemmynaija_hidden');
    Donemmynaija_pauseIcon.classList.remove('Donemmynaija_hidden');
  } else {
    Donemmynaija_pauseIcon.classList.add('Donemmynaija_hidden');
    Donemmynaija_playIcon.classList.remove('Donemmynaija_hidden');
  }
};

// Called automatically by YouTube IFrame API
window.onYouTubeIframeAPIReady = () => {
  Donemmynaija_ytPlayerInstance = new YT.Player('Donemmynaija_ytPlayer', {
    videoId: Donemmynaija_youtubeVideoId,
    playerVars: {
      autoplay: 1,
      mute: 1,
      controls: 0,
      loop: 1,
      playlist: Donemmynaija_youtubeVideoId,
      rel: 0,
      modestbranding: 1,
      playsinline: 1
    },
    events: {
      onReady: (Donemmynaija_event) => {
        Donemmynaija_event.target.mute();
        Donemmynaija_event.target.playVideo();
      },
      onStateChange: (Donemmynaija_event) => {
        if (Donemmynaija_event.data === YT.PlayerState.PLAYING) {
          Donemmynaija_syncPlayPauseIcons(true);
        } else if (
          Donemmynaija_event.data === YT.PlayerState.PAUSED ||
          Donemmynaija_event.data === YT.PlayerState.ENDED
        ) {
          Donemmynaija_syncPlayPauseIcons(false);
        }
      }
    }
  });
};

const Donemmynaija_applyPlatformLinks = () => {
  const Donemmynaija_linkElements = {
    itunes: document.getElementById('Donemmynaija_itunesLink'),
    apple: document.getElementById('Donemmynaija_appleLink'),
    tidal: document.getElementById('Donemmynaija_tidalLink'),
    deezer: document.getElementById('Donemmynaija_deezerLink'),
    anghami: document.getElementById('Donemmynaija_anghamiLink'),
    boomplay: document.getElementById('Donemmynaija_boomplayLink'),
    youtube: document.getElementById('Donemmynaija_youtubeLink'),
    spotify: document.getElementById('Donemmynaija_spotifyLink')
  };

  Object.keys(Donemmynaija_platformLinks).forEach((Donemmynaija_key) => {
    const Donemmynaija_el = Donemmynaija_linkElements[Donemmynaija_key];
    if (Donemmynaija_el && Donemmynaija_platformLinks[Donemmynaija_key]) {
      Donemmynaija_el.href = Donemmynaija_platformLinks[Donemmynaija_key];
    }
  });

  const Donemmynaija_actionButtons = document.querySelectorAll('.Donemmynaija_action_btn[data-platform]');
  Donemmynaija_actionButtons.forEach((Donemmynaija_btn) => {
    Donemmynaija_btn.addEventListener('click', () => {
      const Donemmynaija_platformName = Donemmynaija_btn.getAttribute('data-platform');
      console.log(`Donemmynaija Digital Broadcast - Redirecting to ${Donemmynaija_platformName}`);
    });
  });
};

const Donemmynaija_initSmartLinkApp = () => {
  Donemmynaija_applyPlatformLinks();

  // 1. Video Play/Pause & Mute/Unmute Controls
  const Donemmynaija_videoToggleBtn = document.getElementById('Donemmynaija_videoToggleBtn');
  const Donemmynaija_muteToggleBtn = document.getElementById('Donemmynaija_muteToggleBtn');
  const Donemmynaija_muteLabel = document.getElementById('Donemmynaija_muteLabel');

  Donemmynaija_videoToggleBtn.addEventListener('click', () => {
    if (!Donemmynaija_ytPlayerInstance) return;
    if (Donemmynaija_isVideoPlaying) {
      Donemmynaija_ytPlayerInstance.pauseVideo();
    } else {
      Donemmynaija_ytPlayerInstance.playVideo();
    }
  });

  Donemmynaija_muteToggleBtn.addEventListener('click', () => {
    if (!Donemmynaija_ytPlayerInstance) return;
    if (Donemmynaija_ytPlayerInstance.isMuted()) {
      Donemmynaija_ytPlayerInstance.unMute();
      Donemmynaija_ytPlayerInstance.setVolume(100);
      Donemmynaija_muteLabel.textContent = 'Mute';
    } else {
      Donemmynaija_ytPlayerInstance.mute();
      Donemmynaija_muteLabel.textContent = 'Unmute';
    }
  });

  // 2. "Stay Tuned" Subscribe Modal Logic
  const Donemmynaija_subscribeModal = document.getElementById('Donemmynaija_subscribeModal');
  const Donemmynaija_openModalBtn = document.getElementById('Donemmynaija_openSubscribeModal');
  const Donemmynaija_closeModalBtn = document.getElementById('Donemmynaija_closeModalBtn');
  const Donemmynaija_subscribeForm = document.getElementById('Donemmynaija_subscribeForm');
  const Donemmynaija_formFeedback = document.getElementById('Donemmynaija_formFeedback');

  const Donemmynaija_openModal = () => {
    Donemmynaija_subscribeModal.classList.remove('Donemmynaija_hidden');
  };

  const Donemmynaija_closeModal = () => {
    Donemmynaija_subscribeModal.classList.add('Donemmynaija_hidden');
  };

  Donemmynaija_openModalBtn.addEventListener('click', Donemmynaija_openModal);
  Donemmynaija_closeModalBtn.addEventListener('click', Donemmynaija_closeModal);

  Donemmynaija_subscribeModal.addEventListener('click', (Donemmynaija_event) => {
    if (Donemmynaija_event.target === Donemmynaija_subscribeModal) {
      Donemmynaija_closeModal();
    }
  });

  Donemmynaija_subscribeForm.addEventListener('submit', (Donemmynaija_event) => {
    Donemmynaija_event.preventDefault();
    Donemmynaija_formFeedback.classList.remove('Donemmynaija_hidden');
    Donemmynaija_subscribeForm.reset();
    setTimeout(() => {
      Donemmynaija_closeModal();
      Donemmynaija_formFeedback.classList.add('Donemmynaija_hidden');
    }, 1500);
  });
};

document.addEventListener('DOMContentLoaded', Donemmynaija_initSmartLinkApp);