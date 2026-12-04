# Nest Clean Architecture

Contoh REST API dengan **NestJS** yang memisahkan kode per lapisan (Domain, Application, Infrastructure, Interface), lengkap dengan auth JWT + refresh token, CRUD produk, validasi Zod, cache Redis, dan unit test per lapisan.

## Fitur

- **Auth** — register, verifikasi register, login, refresh token; password di-hash bcrypt, guard berbasis role
- **Produk** — list, detail, create, update, delete (butuh Bearer token)
- **Validasi** — pipe Zod di lapisan Interface, DTO di lapisan Application
- **Dokumentasi** — Swagger di `/api-docs` dengan tag Auth & Product, skema Bearer
- **Observability** — logging Winston (JSON) + middleware request-id dan logger
- **Cache** — Redis lewat `@nestjs/cache-manager` + `@keyv/redis`
- **Testing** — unit test per lapisan di folder `_test/` (entity, dto, use case, controller) dan e2e

## Struktur kode

```text
src/
├── Aplications/       # dto, security (kontrak hash), use_case
├── Commons/           # decorator, filter, helper, interface
├── Domains/           # entity murni + kontrak repository (tanpa framework)
├── Infrastructures/   # entity TypeORM, repository, module, security, middleware HTTP
└── Interfaces/        # controller, guard JWT/role, pipe, validasi Zod
```

Domain tidak bergantung pada NestJS maupun TypeORM: implementasi ada di `Infrastructures/`, sehingga aturan bisnis bisa dites tanpa menyalakan HTTP atau database. Catatan: nama folder `Aplications` mengikuti struktur yang sudah ada di repo ini.

## Endpoint

| Method | Path | Keterangan |
|---|---|---|
| POST | `/auth/register` | daftar user baru |
| POST | `/auth/register/verify` | verifikasi kode registrasi |
| POST | `/auth/login` | login, dapat access + refresh token |
| POST | `/auth/refresh` | tukar refresh token jadi access token |
| GET | `/products` | daftar produk |
| GET | `/products/:id` | detail produk |
| POST | `/products` | buat produk (Bearer) |
| PUT | `/products/:id` | ubah produk (Bearer) |
| DELETE | `/products/:id` | hapus produk (Bearer) |

## Menjalankan

```bash
npm install
# buat .env dari daftar variabel di bawah
npm run start:dev      # http://localhost:3000, Swagger di /api-docs
npm test               # unit test
npm run test:e2e       # end-to-end test
npm run test:cov       # coverage
```

## Environment

| Variabel | Keterangan |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | koneksi PostgreSQL (TypeORM) |
| `JWT_SECRET` | kunci access token |
| `REFRESH_TOKEN_SECRET` | kunci refresh token |
| `REDIS_HOST`, `REDIS_PORT` | cache (default `localhost:6379`) |

Contoh request siap pakai ada di `test.http`.

> Proyek belajar/portofolio, bukan sistem produksi. MIT License — lihat [LICENSE](LICENSE).