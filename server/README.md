# VihaRa API

Content API for VihaRa (Node, Express, MongoDB Atlas).

## Setup

1. Node 20 or newer.
2. `npm install`
3. Copy `.env.example` to `.env` and fill it in.
4. Add your IP address to the Atlas access list.
5. `npm run db:check`

## If the connection fails with `querySrv ECONNREFUSED`

Node could not look up the Atlas address with the system's DNS settings. Add this to `.env`:

```
DNS_SERVERS=1.1.1.1,8.8.8.8
```

Leave it unset if connecting already works.
