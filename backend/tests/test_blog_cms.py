"""Backend tests for Blog CMS - Auth, Blog CRUD, Admin endpoints"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
ADMIN_EMAIL = "goldengehnaofficial@gmail.com"
ADMIN_PASSWORD = "GG@2026ks"

@pytest.fixture(scope="module")
def admin_token():
    resp = requests.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert resp.status_code == 200, f"Login failed: {resp.text}"
    data = resp.json()
    assert data.get("role") == "admin"
    return data["token"]

@pytest.fixture(scope="module")
def auth_headers(admin_token):
    return {"Authorization": f"Bearer {admin_token}"}

class TestAuth:
    def test_admin_login_success(self):
        resp = requests.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
        assert resp.status_code == 200
        data = resp.json()
        assert "token" in data
        assert data["role"] == "admin"
        assert data["email"] == ADMIN_EMAIL

    def test_invalid_login_returns_401(self):
        resp = requests.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": "wrongpass"})
        assert resp.status_code == 401

    def test_get_me_with_token(self, admin_token):
        resp = requests.get(f"{BASE_URL}/api/auth/me", headers={"Authorization": f"Bearer {admin_token}"})
        assert resp.status_code == 200
        data = resp.json()
        assert data["role"] == "admin"

class TestPublicBlogs:
    def test_get_published_blogs(self):
        resp = requests.get(f"{BASE_URL}/api/blogs")
        assert resp.status_code == 200
        blogs = resp.json()
        assert isinstance(blogs, list)
        for blog in blogs:
            assert blog["status"] == "published"

    def test_get_single_blog(self):
        # First get list to find a blog id
        resp = requests.get(f"{BASE_URL}/api/blogs")
        if resp.json():
            blog_id = resp.json()[0]["id"]
            resp2 = requests.get(f"{BASE_URL}/api/blogs/{blog_id}")
            assert resp2.status_code == 200
            data = resp2.json()
            assert data["id"] == blog_id

    def test_get_nonexistent_blog_returns_404(self):
        resp = requests.get(f"{BASE_URL}/api/blogs/nonexistent-id-xyz")
        assert resp.status_code == 404

class TestAdminBlogs:
    created_blog_id = None

    def test_admin_get_all_blogs(self, auth_headers):
        resp = requests.get(f"{BASE_URL}/api/admin/blogs", headers=auth_headers)
        assert resp.status_code == 200
        assert isinstance(resp.json(), list)

    def test_admin_get_blogs_requires_auth(self):
        resp = requests.get(f"{BASE_URL}/api/admin/blogs")
        assert resp.status_code == 401

    def test_create_blog_as_draft(self, auth_headers):
        payload = {
            "title": "TEST_Draft Blog",
            "subtitle": "Test subtitle",
            "content": "Test content body",
            "images": ["https://example.com/img.jpg"],
            "url": "https://example.com",
            "status": "draft"
        }
        resp = requests.post(f"{BASE_URL}/api/admin/blogs", json=payload, headers=auth_headers)
        assert resp.status_code == 200
        data = resp.json()
        assert data["title"] == "TEST_Draft Blog"
        assert data["status"] == "draft"
        assert "id" in data
        TestAdminBlogs.created_blog_id = data["id"]

    def test_create_blog_published(self, auth_headers):
        payload = {
            "title": "TEST_Published Blog",
            "subtitle": "Published subtitle",
            "content": "Published content body",
            "images": [],
            "status": "published"
        }
        resp = requests.post(f"{BASE_URL}/api/admin/blogs", json=payload, headers=auth_headers)
        assert resp.status_code == 200
        data = resp.json()
        assert data["status"] == "published"

    def test_update_blog_status(self, auth_headers):
        if not TestAdminBlogs.created_blog_id:
            pytest.skip("No blog created")
        resp = requests.put(f"{BASE_URL}/api/admin/blogs/{TestAdminBlogs.created_blog_id}",
                           json={"status": "published"}, headers=auth_headers)
        assert resp.status_code == 200
        assert resp.json()["status"] == "published"

    def test_update_blog_title(self, auth_headers):
        if not TestAdminBlogs.created_blog_id:
            pytest.skip("No blog created")
        resp = requests.put(f"{BASE_URL}/api/admin/blogs/{TestAdminBlogs.created_blog_id}",
                           json={"title": "TEST_Updated Title"}, headers=auth_headers)
        assert resp.status_code == 200
        assert resp.json()["title"] == "TEST_Updated Title"

    def test_delete_blog(self, auth_headers):
        if not TestAdminBlogs.created_blog_id:
            pytest.skip("No blog created")
        resp = requests.delete(f"{BASE_URL}/api/admin/blogs/{TestAdminBlogs.created_blog_id}", headers=auth_headers)
        assert resp.status_code == 200
        # Verify deleted
        resp2 = requests.get(f"{BASE_URL}/api/blogs/{TestAdminBlogs.created_blog_id}")
        assert resp2.status_code == 404
