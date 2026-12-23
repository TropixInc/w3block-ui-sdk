# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [2.1.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.1-staging.3...v2.1.1) (2026-12-23)

### [2.1.1-staging.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.1-staging.2...v2.1.1-staging.3) (2026-12-22)

### [2.1.1-staging.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.1-staging.1...v2.1.1-staging.2) (2026-12-22)


### Bug Fixes

* **hooks:** wait for the tenant id before firing user requests ([#447](https://github.com/TropixInc/w3block-ui-sdk/issues/447)) ([a2cd4bc](https://github.com/TropixInc/w3block-ui-sdk/commit/a2cd4bcc23c027a4f8dbfe47a5eb66a9fde229c7)), closes [TropixInc/weblock-workspace#45](https://github.com/TropixInc/weblock-workspace/issues/45)

### [2.1.1-staging.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.1-staging.0...v2.1.1-staging.1) (2026-12-21)

### [2.1.1-staging.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0...v2.1.1-staging.0) (2026-12-16)

## [2.1.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.9...v2.1.0) (2026-12-14)

## [2.1.0-staging.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.8...v2.1.0-staging.9) (2026-12-14)


### Bug Fixes

* **withdraws:** keep the automatic withdraw work out of the release ([#443](https://github.com/TropixInc/w3block-ui-sdk/issues/443)) ([9133591](https://github.com/TropixInc/w3block-ui-sdk/commit/91335915b3d7ef3e11cbe12e977666d817038813)), closes [TropixInc/weblock-workspace#37](https://github.com/TropixInc/weblock-workspace/issues/37) [TropixInc/weblock-workspace#37](https://github.com/TropixInc/weblock-workspace/issues/37) [TropixInc/weblock-workspace#37](https://github.com/TropixInc/weblock-workspace/issues/37)

## [2.1.0-staging.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.7...v2.1.0-staging.8) (2026-11-27)


### Bug Fixes

* **shared:** encode the static search filter value before building the query string ([#440](https://github.com/TropixInc/w3block-ui-sdk/issues/440)) ([cf0b5a4](https://github.com/TropixInc/w3block-ui-sdk/commit/cf0b5a4f28a2bbd286651a91b276ecc149a30dc0))

## [2.1.0-staging.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.6...v2.1.0-staging.7) (2026-11-25)


### Bug Fixes

* **resale:** mount the sales tabs on the client so hydration matches the server ([#439](https://github.com/TropixInc/w3block-ui-sdk/issues/439)) ([445309a](https://github.com/TropixInc/w3block-ui-sdk/commit/445309afe70446fbd25080cdf2eed65ef7e054b7))
* **ssr:** stop referencing window during render in sign-up and receipt modal ([#437](https://github.com/TropixInc/w3block-ui-sdk/issues/437)) ([7e06217](https://github.com/TropixInc/w3block-ui-sdk/commit/7e06217c410b784aded4fd30acb89af7e8529651))
* **table:** keep the status area inside the table structure, no <p> in <p> ([#438](https://github.com/TropixInc/w3block-ui-sdk/issues/438)) ([8d9ecff](https://github.com/TropixInc/w3block-ui-sdk/commit/8d9ecffd5598de0ab9d5d70f684d2a1748e98000))

## [2.1.0-staging.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.5...v2.1.0-staging.6) (2026-11-25)


### Bug Fixes

* **menu:** render the member-since footer as a div, not a <p> ([#435](https://github.com/TropixInc/w3block-ui-sdk/issues/435)) ([02a3f06](https://github.com/TropixInc/w3block-ui-sdk/commit/02a3f06bbf9c0afab5733d578c9e1ac541722829))
* **storefront:** stop nesting the banner CTA anchors inside the slide anchor ([#436](https://github.com/TropixInc/w3block-ui-sdk/issues/436)) ([328101b](https://github.com/TropixInc/w3block-ui-sdk/commit/328101b0316ab40027e9dbb7380af51abe2d09db))

## [2.1.0-staging.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.4...v2.1.0-staging.5) (2026-11-24)


### Bug Fixes

* **tokens:** keep the processing-tokens list fresh despite the query defaults ([#434](https://github.com/TropixInc/w3block-ui-sdk/issues/434)) ([7efb662](https://github.com/TropixInc/w3block-ui-sdk/commit/7efb66201de59d237db56f6a0f34b6229aab81eb))

## [2.1.0-staging.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.3...v2.1.0-staging.4) (2026-11-24)

## [2.1.0-staging.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.2...v2.1.0-staging.3) (2026-11-24)


### Bug Fixes

* **auth:** sign out once on an expired token, with a same-origin callback ([#430](https://github.com/TropixInc/w3block-ui-sdk/issues/430)) ([0738528](https://github.com/TropixInc/w3block-ui-sdk/commit/07385287fc9c2c33e60ccf424049781c5d4014db))
* **auth:** treat a session that cannot be renewed as signed out ([#432](https://github.com/TropixInc/w3block-ui-sdk/issues/432)) ([3e02295](https://github.com/TropixInc/w3block-ui-sdk/commit/3e02295777d64fdbd5b8fe3720a71304798f57d8))
* **auth:** work without a refresh token in the client session ([#431](https://github.com/TropixInc/w3block-ui-sdk/issues/431)) ([346bda6](https://github.com/TropixInc/w3block-ui-sdk/commit/346bda60d9b952eec3bdc64647f5cccc36162923))
* **storefront:** only redirect to http(s) or same-origin targets ([#429](https://github.com/TropixInc/w3block-ui-sdk/issues/429)) ([7458073](https://github.com/TropixInc/w3block-ui-sdk/commit/7458073698993d9fb191b1cd744040ef63fa7db4))

## [2.1.0-staging.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.1...v2.1.0-staging.2) (2026-11-23)

## [2.1.0-staging.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.1.0-staging.0...v2.1.0-staging.1) (2026-11-23)


### Bug Fixes

* **pass:** guard the Clients page with usePrivateRoute ([#425](https://github.com/TropixInc/w3block-ui-sdk/issues/425)) ([3ac9245](https://github.com/TropixInc/w3block-ui-sdk/commit/3ac924564b42f0127e00b83a4cb5a66e38af8940))

## [2.1.0-staging.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.54-staging.1...v2.1.0-staging.0) (2026-11-23)


### Features

* **facelift:** clients page on real data and card mode for GenericTable ([19e1178](https://github.com/TropixInc/w3block-ui-sdk/commit/19e1178c8bcb7b8e5c5570e9b7f52065cdd4d908))
* **facelift:** loading states, mobile token grid and small copy fixes ([9d0af9d](https://github.com/TropixInc/w3block-ui-sdk/commit/9d0af9dfdd6c9dd5c801427246a3f335d1cee2f4))
* **notifications:** switches and compact save button ([17703b1](https://github.com/TropixInc/w3block-ui-sdk/commit/17703b1e3f9e47ae8063d2c78b8de6a374330cec))
* **pass,addFunds:** facelift of the operator benefit detail and the manual add-funds page ([de20ab2](https://github.com/TropixInc/w3block-ui-sdk/commit/de20ab2cfd9c29ac1bf680b537006907f5843cf1))
* **pass:** balance as a KPI card and no repeated description ([f718905](https://github.com/TropixInc/w3block-ui-sdk/commit/f7189057f944472540bb8cb834682b8bd88c45e2))
* **profile:** read view for approved contexts and loading skeleton ([5830686](https://github.com/TropixInc/w3block-ui-sdk/commit/583068636f709275449af32115fa2c57e91e9e45))
* **requests:** status pills, name-first user cell and unified filters ([6c96563](https://github.com/TropixInc/w3block-ui-sdk/commit/6c9656363aaf4bdd31c809d7c742511942f7135c))
* **tokens:** facelift of the holder token detail and use-benefit pages ([1dd3159](https://github.com/TropixInc/w3block-ui-sdk/commit/1dd3159bc8ccac5455179aeff8e465d9f062f011))
* **withdraws:** redesign the admin withdraw report ([6190792](https://github.com/TropixInc/w3block-ui-sdk/commit/6190792ffbb807437099f490047181c62b856c9c))


### Bug Fixes

* **lint:** allow the intentional control-char regex in sanitizeHtml ([3b5f33d](https://github.com/TropixInc/w3block-ui-sdk/commit/3b5f33da3a56bcb3c36213a6c30206fa1930d84d)), closes [#421](https://github.com/TropixInc/w3block-ui-sdk/issues/421) [#423](https://github.com/TropixInc/w3block-ui-sdk/issues/423)
* **orders:** expanded order shows only known totals ([5aee384](https://github.com/TropixInc/w3block-ui-sdk/commit/5aee3841cbfd8f93231dc30e162f61b1dc5bb879))
* **pass:** stop retrying an unknown or expired share code and translate the error ([4378f75](https://github.com/TropixInc/w3block-ui-sdk/commit/4378f75aff59e2cd6caacfe176c163b24a6d4546))
* **pass:** wait for the tenant before fetching a pass and its benefits ([605f0b4](https://github.com/TropixInc/w3block-ui-sdk/commit/605f0b4e6f7a71081653debd3306291b0b71a5c3))
* **security:** sanitize rich-text HTML before rendering ([60fb601](https://github.com/TropixInc/w3block-ui-sdk/commit/60fb60167ae30589dd7161b311b09ef9263fd837))
* **wallet:** equalize token card heights ([3674743](https://github.com/TropixInc/w3block-ui-sdk/commit/3674743c15e3c1bf3e205a242b94ece24d5d1c59))
* **withdraws:** tolerate APIs that reject status[] and cap samples at 50 ([b2e58cf](https://github.com/TropixInc/w3block-ui-sdk/commit/b2e58cf011cdce1ea07ca81f35e43ad3568898c4))

### [2.0.54-staging.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.54-staging.0...v2.0.54-staging.1) (2026-11-19)

### [2.0.54-staging.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.53...v2.0.54-staging.0) (2026-11-18)


### Features

* **account:** profile, orders, cards, affiliates and notifications on the facelift primitives ([17aa09b](https://github.com/TropixInc/w3block-ui-sdk/commit/17aa09b139c6ccd3eea07589bb5aa9775fc661e6))
* **kyc:** per-field moderation status chip on admin review ([614c79f](https://github.com/TropixInc/w3block-ui-sdk/commit/614c79f395608290eaf1d87d9062e7b7918de155)), closes [TropixInc/weblock-workspace#19](https://github.com/TropixInc/weblock-workspace/issues/19)
* **operation:** requests, usage report, operator payment and pass tool on the facelift primitives ([3df8491](https://github.com/TropixInc/w3block-ui-sdk/commit/3df8491c7acfc6e33bbd2a81d8592a9d5feb860b))
* **secondary:** rewards, add funds, connections, link account, resale and pass-use screens on the facelift tokens ([11c0ae9](https://github.com/TropixInc/w3block-ui-sdk/commit/11c0ae9642e34ff17a016744642253ebec1cf17b))
* **shell:** single ordered internal menu, user card and mobile drawer ([c4d112e](https://github.com/TropixInc/w3block-ui-sdk/commit/c4d112e6cf6af3faa1be65279751cf0a1840124e))
* **statement:** facelift de Lançamentos futuros e Extrato com marcação de repasse ([0c86341](https://github.com/TropixInc/w3block-ui-sdk/commit/0c8634193b874abf467a98bc692561a3bce297b6))
* **ui:** shared facelift primitives ([18baef0](https://github.com/TropixInc/w3block-ui-sdk/commit/18baef09d36d2de5912008790df56a4aa6b87e63))
* **wallet:** wallet overview and withdraws on the facelift primitives ([58ef40c](https://github.com/TropixInc/w3block-ui-sdk/commit/58ef40c26d5e41c3dfaecb92fceef391b417d0ea))
* **withdraws:** módulo de saques automáticos para a Zuca ([0c0deb1](https://github.com/TropixInc/w3block-ui-sdk/commit/0c0deb1505cc13257aa01fcc23ccbe20ed0ff6f2)), closes [#697](https://github.com/TropixInc/w3block-ui-sdk/issues/697)


### Bug Fixes

* **account:** single status on profile contexts, loyalty payment label ([953d56b](https://github.com/TropixInc/w3block-ui-sdk/commit/953d56b837bbda97a0c796590e88005421a7bdd5))
* **calendar:** evitar sobreposição da seta no select de ano ([999c5bd](https://github.com/TropixInc/w3block-ui-sdk/commit/999c5bdad2be83100842a1ca478e3a95177f647f))
* **link-account:** escape values interpolated into the tenant message ([0bcad20](https://github.com/TropixInc/w3block-ui-sdk/commit/0bcad20ef4b3bd566355fa397fb08862fde9a9e1))
* **statement:** cards de resumo sem summary na visão admin e rótulo do menu ([c420937](https://github.com/TropixInc/w3block-ui-sdk/commit/c4209378957b682d9e8086967b67f4570bf159d7))
* **statement:** fonte mono via valor arbitrário (font-mono não existe no tema) ([19e0cc9](https://github.com/TropixInc/w3block-ui-sdk/commit/19e0cc9b1bee60e2156b42db29bad5f07af624bd))
* **statement:** mobile polish for future statement and extract ([75bc8cc](https://github.com/TropixInc/w3block-ui-sdk/commit/75bc8cc4beca1364c7d3be16f961e81e7d0109eb))
* **statement:** review follow-ups and settlement unit tests ([20f8067](https://github.com/TropixInc/w3block-ui-sdk/commit/20f80678ada9af5272dbaf80d9959035f35a0bba))
* **wallet:** date fallback, client-side in-progress filter, plain empty text ([5bf57fa](https://github.com/TropixInc/w3block-ui-sdk/commit/5bf57faa3841f4075151e47dc12141f78089b0e3))
* **withdraws:** review follow-ups on mock fallback, cache and exports ([863fbcb](https://github.com/TropixInc/w3block-ui-sdk/commit/863fbcb300fe3278e3d4cb6f8162e2f1b40332c3))

### [2.0.53](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.52...v2.0.53) (2026-08-28)


### Bug Fixes

* **kyc:** enviar null quando todos os telefones do formulario forem apagados ([eddc94a](https://github.com/TropixInc/w3block-ui-sdk/commit/eddc94adc12ec751ad36696ca3442b573c96b68c))

### [2.0.52](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.51...v2.0.52) (2026-07-08)

### [2.0.51](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.50...v2.0.51) (2026-07-08)


### Features

* **kyc:** per-field moderation status chip + redesigned review rows ([adc7b94](https://github.com/TropixInc/w3block-ui-sdk/commit/adc7b9415381b131ae64479a1a2d566985844b51)), closes [TropixInc/weblock-workspace#19](https://github.com/TropixInc/weblock-workspace/issues/19) [#411](https://github.com/TropixInc/w3block-ui-sdk/issues/411) [TropixInc/weblock-workspace#19](https://github.com/TropixInc/weblock-workspace/issues/19)
* **shared:** v2 surface/variant flags for filters and GenericTable ([f8fbffe](https://github.com/TropixInc/w3block-ui-sdk/commit/f8fbffe6dcb56e3b2b473156d53dcef9552fde2e)), closes [#8b93a3](https://github.com/TropixInc/w3block-ui-sdk/issues/8b93a3)

### [2.0.50](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.49...v2.0.50) (2026-04-02)


### Bug Fixes

* **withdraws:** fix auth race condition, pagination loss and improve admin UI ([4316848](https://github.com/TropixInc/w3block-ui-sdk/commit/43168489092d0f918ba882f807fb2bd8991a140c))

### [2.0.49](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.48...v2.0.49) (2026-04-01)


### Bug Fixes

* add all missing deps to useOAuthSignIn effects, remove eslint-disable comments ([5261f5c](https://github.com/TropixInc/w3block-ui-sdk/commit/5261f5cd60ce27b817719e0699125f7f8c05247a))
* remove file-level exhaustive-deps disable in useOAuthSignIn ([1696e9b](https://github.com/TropixInc/w3block-ui-sdk/commit/1696e9b9100c3d9ef9eaa3bb2bdbcf21f444e157))

### [2.0.48](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.47...v2.0.48) (2026-03-26)

### [2.0.47](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.46...v2.0.47) (2026-03-26)

### [2.0.46](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.45...v2.0.46) (2026-03-26)

### [2.0.45](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.44...v2.0.45) (2026-03-03)

### [2.0.44](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.43...v2.0.44) (2026-02-26)

### [2.0.43](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.42...v2.0.43) (2026-02-26)

### [2.0.42](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.41...v2.0.42) (2026-01-14)

### [2.0.41](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.40...v2.0.41) (2026-01-13)

### [2.0.40](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.39...v2.0.40) (2025-12-12)

### [2.0.39](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.38...v2.0.39) (2025-12-11)

### [2.0.38](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.37...v2.0.38) (2025-12-11)

### [2.0.37](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.36...v2.0.37) (2025-12-11)

### [2.0.36](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.35...v2.0.36) (2025-12-11)

### [2.0.35](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.33...v2.0.35) (2025-12-11)

### [2.0.34](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.33...v2.0.34) (2025-12-11)

### [2.0.33](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.32...v2.0.33) (2025-12-11)

### [2.0.32](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.31...v2.0.32) (2025-12-11)

### [2.0.31](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.30...v2.0.31) (2025-12-11)

### [2.0.30](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.29...v2.0.30) (2025-12-10)

### [2.0.29](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.28...v2.0.29) (2025-12-09)

### [2.0.28](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.27...v2.0.28) (2025-12-03)

### [2.0.27](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.26...v2.0.27) (2025-11-28)

### [2.0.26](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.25...v2.0.26) (2025-11-26)

### [2.0.25](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.24...v2.0.25) (2025-11-25)

### [2.0.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.23...v2.0.24) (2025-11-12)

### [2.0.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.22...v2.0.23) (2025-11-12)

### [2.0.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.21...v2.0.22) (2025-11-07)

### [2.0.21](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.20...v2.0.21) (2025-10-23)

### [2.0.20](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.19...v2.0.20) (2025-10-16)

### [2.0.19](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.18...v2.0.19) (2025-10-09)

### [2.0.18](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7-alpha.4...v2.0.18) (2025-10-06)

### [2.0.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.16...v2.0.17) (2025-09-08)

### [2.0.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.15...v2.0.16) (2025-09-08)

### [2.0.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.14...v2.0.15) (2025-09-05)

### [2.0.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.13...v2.0.14) (2025-09-05)

### [2.0.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.12...v2.0.13) (2025-09-05)

### [2.0.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.11...v2.0.12) (2025-09-04)

### [2.0.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.10...v2.0.11) (2025-09-01)

### [2.0.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.9...v2.0.10) (2025-08-29)

### [2.0.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7-alpha.2...v2.0.9) (2025-08-27)

### [2.0.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7...v2.0.8) (2025-08-21)

### [2.0.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7-alpha.0...v2.0.7) (2025-08-18)

### [2.0.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.16...v2.0.17) (2025-09-08)

### [2.0.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.15...v2.0.16) (2025-09-08)

### [2.0.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.14...v2.0.15) (2025-09-05)

### [2.0.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.13...v2.0.14) (2025-09-05)

### [2.0.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.12...v2.0.13) (2025-09-05)

### [2.0.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.11...v2.0.12) (2025-09-04)

### [2.0.7-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7-alpha.3...v2.0.7-alpha.4) (2025-10-06)

### [2.0.7-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7-alpha.2...v2.0.7-alpha.3) (2025-10-03)

### [2.0.7-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7-alpha.1...v2.0.7-alpha.2) (2025-08-22)

### [2.0.7-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7-alpha.0...v2.0.7-alpha.1) (2025-08-21)

### [2.0.7-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.6...v2.0.7-alpha.0) (2025-08-15)

## [2.0.0-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.86...v2.0.0-alpha.1) (2025-08-04)

### [1.15.55-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.54...v1.15.55-alpha.0) (2025-04-30)

### [1.16.1-alpha.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.4...v1.16.1-alpha.5) (2025-04-03)

### [1.16.1-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.3...v1.16.1-alpha.4) (2025-04-02)

### [1.16.1-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.2...v1.16.1-alpha.3) (2025-04-01)

### [1.16.1-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.1...v1.16.1-alpha.2) (2025-03-24)

### [1.16.1-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.0...v1.16.1-alpha.1) (2025-03-19)

### [1.16.1-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.0...v1.16.1-alpha.0) (2025-03-17)

## [1.16.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.0-alpha.2...v1.16.0) (2025-03-17)

## [1.16.0-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.44-alpha.2...v1.16.0-alpha.2) (2025-03-17)

### [1.15.44-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.44...v1.15.44-alpha.2) (2025-03-17)

### [1.15.44-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.44-alpha.0...v1.15.44-alpha.1) (2025-03-14)

### [1.15.44-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.43...v1.15.44-alpha.0) (2025-03-14)
### [2.0.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.10...v2.0.11) (2025-09-01)

### [2.0.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.9...v2.0.10) (2025-08-29)

### [2.0.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.8...v2.0.9) (2025-08-27)

### [2.0.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.7...v2.0.8) (2025-08-21)

### [2.0.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.6...v2.0.7) (2025-08-18)

### [2.0.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.5...v2.0.6) (2025-08-14)

### [2.0.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.4...v2.0.5) (2025-08-12)

### [2.0.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.3...v2.0.4) (2025-08-12)

### [2.0.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.2...v2.0.3) (2025-08-12)

### [2.0.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.1...v2.0.2) (2025-08-12)

### [2.0.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v2.0.0...v2.0.1) (2025-08-11)

## [2.0.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.89...v2.0.0) (2025-08-11)


### Features

* PR for Release ([#367](https://github.com/TropixInc/w3block-ui-sdk/issues/367)) ([d934412](https://github.com/TropixInc/w3block-ui-sdk/commit/d9344125bb06f125d47971eccc6b77e566b08982)), closes [#351](https://github.com/TropixInc/w3block-ui-sdk/issues/351) [#363](https://github.com/TropixInc/w3block-ui-sdk/issues/363) [#352](https://github.com/TropixInc/w3block-ui-sdk/issues/352) [#354](https://github.com/TropixInc/w3block-ui-sdk/issues/354) [#359](https://github.com/TropixInc/w3block-ui-sdk/issues/359)

## [2.0.0-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.55-alpha.0...v2.0.0-alpha.1) (2025-08-04)

## [2.0.0-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.79...v2.0.0-alpha.0) (2025-08-01)

### [1.15.89](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.88...v1.15.89) (2025-08-08)

### [1.15.88](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.87...v1.15.88) (2025-08-06)

### [1.15.87](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.86...v1.15.87) (2025-08-05)

### [1.15.86](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.85...v1.15.86) (2025-06-25)

### [1.15.85](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.84...v1.15.85) (2025-06-23)

### [1.15.84](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.83...v1.15.84) (2025-06-18)

### [1.15.83](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.82...v1.15.83) (2025-06-18)

### [1.15.82](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.81...v1.15.82) (2025-06-17)

### [1.15.81](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.80...v1.15.81) (2025-06-17)

### [1.15.80](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.79...v1.15.80) (2025-06-13)

### [1.15.55-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.54...v1.15.55-alpha.0) (2025-04-30)

### [1.16.1-alpha.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.4...v1.16.1-alpha.5) (2025-04-03)

### [1.16.1-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.3...v1.16.1-alpha.4) (2025-04-02)

### [1.16.1-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.2...v1.16.1-alpha.3) (2025-04-01)

### [1.16.1-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.1...v1.16.1-alpha.2) (2025-03-24)

### [1.16.1-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.1-alpha.0...v1.16.1-alpha.1) (2025-03-19)

### [1.16.1-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.0...v1.16.1-alpha.0) (2025-03-17)

## [1.16.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.16.0-alpha.2...v1.16.0) (2025-03-17)

## [1.16.0-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.44-alpha.2...v1.16.0-alpha.2) (2025-03-17)

### [1.15.44-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.44...v1.15.44-alpha.2) (2025-03-17)

### [1.15.44-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.44-alpha.0...v1.15.44-alpha.1) (2025-03-14)

### [1.15.44-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.43...v1.15.44-alpha.0) (2025-03-14)

### [1.15.79](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.78...v1.15.79) (2025-06-12)

### [1.15.78](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.77...v1.15.78) (2025-06-11)

### [1.15.77](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.76...v1.15.77) (2025-06-11)

### [1.15.76](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.75...v1.15.76) (2025-06-10)

### [1.15.75](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.74...v1.15.75) (2025-06-03)

### [1.15.74](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.73...v1.15.74) (2025-05-29)

### [1.15.73](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.72...v1.15.73) (2025-05-27)

### [1.15.72](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.71...v1.15.72) (2025-05-23)

### [1.15.71](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.70...v1.15.71) (2025-05-23)

### [1.15.70](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.69...v1.15.70) (2025-05-22)

### [1.15.69](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.68...v1.15.69) (2025-05-21)

### [1.15.68](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.67...v1.15.68) (2025-05-19)

### [1.15.67](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.66...v1.15.67) (2025-05-19)

### [1.15.66](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.65...v1.15.66) (2025-05-19)

### [1.15.65](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.64...v1.15.65) (2025-05-16)

### [1.15.64](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.63...v1.15.64) (2025-05-14)

### [1.15.63](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.62...v1.15.63) (2025-05-14)

### [1.15.62](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.61...v1.15.62) (2025-05-13)

### [1.15.61](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.60...v1.15.61) (2025-05-13)

### [1.15.60](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.59...v1.15.60) (2025-05-12)

### [1.15.59](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.58...v1.15.59) (2025-05-08)

### [1.15.58](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.57...v1.15.58) (2025-05-06)

### [1.15.57](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.56...v1.15.57) (2025-04-30)

### [1.15.56](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.55...v1.15.56) (2025-04-30)

### [1.15.55](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.54...v1.15.55) (2025-04-30)

### [1.15.54](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.53...v1.15.54) (2025-04-29)

### [1.15.53](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.52...v1.15.53) (2025-04-24)

### [1.15.52](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.51...v1.15.52) (2025-04-14)

### [1.15.51](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.50...v1.15.51) (2025-04-11)

### [1.15.50](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.49...v1.15.50) (2025-04-11)

### [1.15.49](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.48...v1.15.49) (2025-04-11)

### [1.15.48](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.47...v1.15.48) (2025-04-11)

### [1.15.47](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.46...v1.15.47) (2025-04-07)

### [1.15.46](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.45...v1.15.46) (2025-04-07)

### [1.15.45](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.44...v1.15.45) (2025-04-07)

### [1.15.44](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.43...v1.15.44) (2025-03-17)

### [1.15.43](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.42...v1.15.43) (2025-03-06)

### [1.15.42](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.41...v1.15.42) (2025-02-19)

### [1.15.41](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.40...v1.15.41) (2025-01-31)

### [1.15.40](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.39...v1.15.40) (2025-01-30)

### [1.15.39](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.38...v1.15.39) (2025-01-30)

### [1.15.38](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.37...v1.15.38) (2025-01-30)

### [1.15.37](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.36...v1.15.37) (2025-01-27)

### [1.15.36](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.35...v1.15.36) (2025-01-22)

### [1.15.35](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.34...v1.15.35) (2025-01-21)

### [1.15.34](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.33...v1.15.34) (2025-01-17)

### [1.15.33](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.32...v1.15.33) (2025-01-08)

### [1.15.32](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.31...v1.15.32) (2024-12-27)

### [1.15.31](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.30...v1.15.31) (2024-12-27)

### [1.15.30](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.29...v1.15.30) (2024-12-23)

### [1.15.29](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.28...v1.15.29) (2024-12-18)

### [1.15.28](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.27...v1.15.28) (2024-12-17)

### [1.15.27](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.26...v1.15.27) (2024-12-12)

### [1.15.26](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.25...v1.15.26) (2024-12-11)

### [1.15.25](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.24...v1.15.25) (2024-12-10)

### [1.15.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.23...v1.15.24) (2024-12-04)

### [1.15.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.22...v1.15.23) (2024-12-04)

### [1.15.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.21...v1.15.22) (2024-12-04)

### [1.15.9-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.13...v1.15.9-alpha.1) (2024-11-21)

### [1.15.9-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.12...v1.15.9-alpha.0) (2024-11-19)

### [1.15.9-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.13...v1.15.9-alpha.1) (2024-11-21)

### [1.15.9-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.12...v1.15.9-alpha.0) (2024-11-19)
### [1.15.21](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.20...v1.15.21) (2024-12-02)

### [1.15.20](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.19...v1.15.20) (2024-11-29)

### [1.15.19](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.18...v1.15.19) (2024-11-28)

### [1.15.18](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.17...v1.15.18) (2024-11-28)

### [1.15.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.16...v1.15.17) (2024-11-27)

### [1.15.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.15...v1.15.16) (2024-11-27)

### [1.15.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.14...v1.15.15) (2024-11-25)

### [1.15.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.13...v1.15.14) (2024-11-21)

### [1.15.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.12...v1.15.13) (2024-11-19)

### [1.15.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.11...v1.15.12) (2024-11-19)

### [1.15.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.10...v1.15.11) (2024-11-13)

### [1.15.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.9...v1.15.10) (2024-11-13)

### [1.15.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.8...v1.15.9) (2024-11-13)
### [1.15.9-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.8...v1.15.9-alpha.0) (2024-11-19)

### [1.15.5-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.5-alpha.3...v1.15.5-alpha.4) (2024-11-11)

### [1.15.5-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.7...v1.15.5-alpha.3) (2024-11-07)

### [1.15.5-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.6...v1.15.5-alpha.2) (2024-11-05)

### [1.15.5-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.5...v1.15.5-alpha.1) (2024-10-29)

### [1.15.5-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.4...v1.15.5-alpha.0) (2024-10-28)

### [1.15.2-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.1...v1.15.2-alpha.0) (2024-10-14)

### [1.15.5-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.5-alpha.3...v1.15.5-alpha.4) (2024-11-11)

### [1.15.5-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.5-alpha.2...v1.15.5-alpha.3) (2024-11-07)

### [1.15.5-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.5-alpha.1...v1.15.5-alpha.2) (2024-11-05)

### [1.15.5-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.5-alpha.0...v1.15.5-alpha.1) (2024-10-29)

### [1.15.5-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.4...v1.15.5-alpha.0) (2024-10-28)

### [1.15.2-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.1...v1.15.2-alpha.0) (2024-10-14)

### [1.15.2-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.1...v1.15.2-alpha.0) (2024-10-14)
### [1.15.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.7...v1.15.8) (2024-11-12)

### [1.15.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.6...v1.15.7) (2024-11-05)

### [1.15.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.5...v1.15.6) (2024-10-30)

### [1.15.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.4...v1.15.5) (2024-10-28)

### [1.15.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.3...v1.15.4) (2024-10-25)

### [1.15.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.2...v1.15.3) (2024-10-23)

### [1.15.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.1...v1.15.2) (2024-10-21)

### [1.15.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.15.0...v1.15.1) (2024-10-10)

## [1.15.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.51...v1.15.0) (2024-10-04)

### [1.14.51](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.50...v1.14.51) (2024-09-27)

### [1.14.50](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.49...v1.14.50) (2024-09-20)

### [1.14.49](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.48...v1.14.49) (2024-09-18)

### [1.14.48](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.47...v1.14.48) (2024-09-12)

### [1.14.47](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.46...v1.14.47) (2024-09-04)

### [1.14.46](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.45...v1.14.46) (2024-09-04)

### [1.14.45](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.44...v1.14.45) (2024-09-03)

### [1.14.44](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.43...v1.14.44) (2024-09-02)

### [1.14.43](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.42...v1.14.43) (2024-08-29)

### [1.14.42](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.41...v1.14.42) (2024-08-28)

### [1.14.41](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.39...v1.14.41) (2024-08-27)

### [1.14.40](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.39...v1.14.40) (2024-08-27)

### [1.14.39](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.38...v1.14.39) (2024-08-27)

### [1.14.38](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.37...v1.14.38) (2024-08-27)

### [1.14.37](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.36...v1.14.37) (2024-08-22)

### [1.14.36](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.35...v1.14.36) (2024-08-20)

### [1.14.35](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.34...v1.14.35) (2024-08-20)

### [1.14.34](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.33...v1.14.34) (2024-08-20)

### [1.14.33](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.32...v1.14.33) (2024-08-19)

### [1.14.32](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.31...v1.14.32) (2024-08-16)

### [1.14.31](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.30...v1.14.31) (2024-08-15)

### [1.14.30](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.29...v1.14.30) (2024-08-14)

### [1.14.29](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.28...v1.14.29) (2024-08-14)

### [1.14.28](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.27...v1.14.28) (2024-08-12)

### [1.14.27](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.26...v1.14.27) (2024-08-12)

### [1.14.26](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.25...v1.14.26) (2024-08-08)

### [1.14.25](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.24...v1.14.25) (2024-08-08)

### [1.14.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.17-alpha.4...v1.14.24) (2024-08-08)


### Features

* added new types of kyc ([169acde](https://github.com/TropixInc/w3block-ui-sdk/commit/169acde6dee336e48a69e2874caa01e3fdd29615))

### [1.14.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.17-alpha.1...v1.14.23) (2024-08-01)

### [1.14.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.22...v1.14.23) (2024-08-01)
### [1.14.17-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.17-alpha.3...v1.14.17-alpha.4) (2024-08-08)

### [1.14.17-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.17-alpha.2...v1.14.17-alpha.3) (2024-08-07)

### [1.14.17-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.17-alpha.1...v1.14.17-alpha.2) (2024-08-02)

### [1.14.17-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.22...v1.14.17-alpha.1) (2024-08-01)

### [1.14.17-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.17...v1.14.17-alpha.0) (2024-07-15)

### [1.14.17-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.16...v1.14.17-alpha.0) (2024-07-15)

### [1.14.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.21...v1.14.22) (2024-07-31)

### [1.14.21](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.20...v1.14.21) (2024-07-24)

### [1.14.20](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.19...v1.14.20) (2024-07-19)

### [1.14.19](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.18...v1.14.19) (2024-07-17)

### [1.14.18](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.17...v1.14.18) (2024-07-16)

### [1.14.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.16...v1.14.17) (2024-07-15)

### [1.14.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.15...v1.14.16) (2024-07-11)

### [1.14.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.14...v1.14.15) (2024-07-11)

### [1.14.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.13...v1.14.14) (2024-07-09)

### [1.14.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.12...v1.14.13) (2024-07-09)

### [1.14.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.11...v1.14.12) (2024-07-09)

### [1.14.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.10...v1.14.11) (2024-07-09)

### [1.14.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.9...v1.14.10) (2024-07-08)

### [1.14.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.7...v1.14.9) (2024-07-05)

### [1.13.23-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.25...v1.13.23-alpha.0) (2024-05-20)

### [1.14.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.7...v1.14.8) (2024-07-05)

### [1.13.23-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.25...v1.13.23-alpha.0) (2024-05-20)

### [1.13.23-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.22...v1.13.23-alpha.0) (2024-05-20)
### [1.14.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.6...v1.14.7) (2024-06-27)

### [1.14.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.5...v1.14.6) (2024-06-27)

### [1.14.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.4...v1.14.5) (2024-06-26)

### [1.14.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.3...v1.14.4) (2024-06-25)

### [1.14.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.2...v1.14.3) (2024-06-25)

### [1.14.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.1...v1.14.2) (2024-06-21)

### [1.14.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.14.0...v1.14.1) (2024-06-20)

## [1.14.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.40...v1.14.0) (2024-06-20)

### [1.13.40](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.39...v1.13.40) (2024-06-18)

### [1.13.39](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.38...v1.13.39) (2024-06-17)

### [1.13.38](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.37...v1.13.38) (2024-06-17)

### [1.13.37](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.36...v1.13.37) (2024-06-17)

### [1.13.36](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.35...v1.13.36) (2024-06-07)

### [1.13.35](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.34...v1.13.35) (2024-06-05)

### [1.13.34](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.33...v1.13.34) (2024-06-05)

### [1.13.33](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.32...v1.13.33) (2024-06-04)

### [1.13.32](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.31...v1.13.32) (2024-05-27)

### [1.13.31](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.30...v1.13.31) (2024-05-24)

### [1.13.30](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.29...v1.13.30) (2024-05-24)

### [1.13.29](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.28...v1.13.29) (2024-05-24)

### [1.13.28](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.27...v1.13.28) (2024-05-24)

### [1.13.27](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.26...v1.13.27) (2024-05-23)

### [1.13.26](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.25...v1.13.26) (2024-05-21)

### [1.13.25](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.24...v1.13.25) (2024-05-15)

### [1.13.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.23...v1.13.24) (2024-05-14)

### [1.13.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.22...v1.13.23) (2024-05-10)

### [1.13.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.21...v1.13.22) (2024-05-09)

### [1.13.21](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.20...v1.13.21) (2024-05-08)

### [1.13.20](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.19...v1.13.20) (2024-05-07)

### [1.13.19](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.18...v1.13.19) (2024-05-03)

### [1.13.18](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.17...v1.13.18) (2024-05-03)

### [1.13.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.16...v1.13.17) (2024-05-03)

### [1.13.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.15...v1.13.16) (2024-05-03)

### [1.13.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.14...v1.13.15) (2024-05-02)

### [1.13.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.13...v1.13.14) (2024-04-30)

### [1.13.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.12...v1.13.13) (2024-04-30)

### [1.13.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.11...v1.13.12) (2024-04-29)

### [1.13.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.10...v1.13.11) (2024-04-29)

### [1.13.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.9...v1.13.10) (2024-04-26)

### [1.13.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.8...v1.13.9) (2024-04-26)

### [1.13.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.7...v1.13.8) (2024-04-25)

### [1.13.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.6...v1.13.7) (2024-04-24)

### [1.13.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.5...v1.13.6) (2024-04-22)

### [1.13.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.4...v1.13.5) (2024-04-22)

### [1.13.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.3...v1.13.4) (2024-04-22)

### [1.13.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.2...v1.13.3) (2024-04-19)

### [1.13.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.1...v1.13.2) (2024-04-19)

### [1.13.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.13.0...v1.13.1) (2024-04-18)

## [1.13.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.7...v1.13.0) (2024-04-18)

### [1.12.49](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.3...v1.12.49) (2024-04-17)

### [1.12.49](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.48...v1.12.49) (2024-04-17)
### [1.12.49-alpha.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.6...v1.12.49-alpha.7) (2024-04-18)

### [1.12.49-alpha.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.5...v1.12.49-alpha.6) (2024-04-17)

### [1.12.49-alpha.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.3...v1.12.49-alpha.5) (2024-04-17)

### [1.12.49-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.3...v1.12.49-alpha.4) (2024-04-17)

### [1.12.49-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.2...v1.12.49-alpha.3) (2024-04-15)

### [1.12.49-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.1...v1.12.49-alpha.2) (2024-04-11)

### [1.12.49-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.49-alpha.0...v1.12.49-alpha.1) (2024-04-10)

### [1.12.49-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.48...v1.12.49-alpha.0) (2024-04-08)

### [1.12.48](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.47...v1.12.48) (2024-04-03)

### [1.12.47](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.46...v1.12.47) (2024-04-02)

### [1.12.46](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.45...v1.12.46) (2024-03-28)

### [1.12.45](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.44...v1.12.45) (2024-03-27)

### [1.12.44](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.43...v1.12.44) (2024-03-22)

### [1.12.43](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.42...v1.12.43) (2024-03-22)

### [1.12.42](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.41...v1.12.42) (2024-03-21)

### [1.12.41](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.40...v1.12.41) (2024-03-19)

### [1.12.40](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.39...v1.12.40) (2024-03-18)

### [1.12.39](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.38...v1.12.39) (2024-03-18)

### [1.12.38](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.37...v1.12.38) (2024-03-15)

### [1.12.37](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.36...v1.12.37) (2024-03-15)

### [1.12.36](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.35...v1.12.36) (2024-03-14)

### [1.12.35](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.34...v1.12.35) (2024-03-13)

### [1.12.34](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.33...v1.12.34) (2024-03-13)

### [1.12.33](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.32...v1.12.33) (2024-03-08)

### [1.12.32](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.31...v1.12.32) (2024-03-07)

### [1.12.31](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.30...v1.12.31) (2024-03-07)

### [1.12.30](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.29...v1.12.30) (2024-03-05)

### [1.12.29](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.28...v1.12.29) (2024-03-02)

### [1.12.28](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.27...v1.12.28) (2024-03-01)

### [1.12.27](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.26...v1.12.27) (2024-03-01)

### [1.12.26](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.25...v1.12.26) (2024-02-29)

### [1.12.25](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.24...v1.12.25) (2024-02-29)

### [1.12.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.23...v1.12.24) (2024-02-27)

### [1.12.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.22...v1.12.23) (2024-02-27)

### [1.12.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.21...v1.12.22) (2024-02-23)

### [1.12.21](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.20...v1.12.21) (2024-02-23)

### [1.12.20](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.19...v1.12.20) (2024-02-22)

### [1.12.19](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.18...v1.12.19) (2024-02-22)

### [1.12.18](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.17...v1.12.18) (2024-02-21)

### [1.12.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.16...v1.12.17) (2024-02-20)

### [1.12.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.15...v1.12.16) (2024-02-20)

### [1.12.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.14...v1.12.15) (2024-02-20)

### [1.12.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.13...v1.12.14) (2024-02-19)

### [1.12.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.12...v1.12.13) (2024-02-16)

### [1.12.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.11...v1.12.12) (2024-02-16)

### [1.12.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.10...v1.12.11) (2024-02-15)

### [1.12.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.9...v1.12.10) (2024-02-15)

### [1.12.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.8...v1.12.9) (2024-02-15)

### [1.12.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.7...v1.12.8) (2024-02-15)

### [1.12.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.6...v1.12.7) (2024-02-09)

### [1.12.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.5...v1.12.6) (2024-02-09)

### [1.12.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.4...v1.12.5) (2024-02-09)

### [1.12.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.3...v1.12.4) (2024-02-08)

### [1.12.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.2...v1.12.3) (2024-02-08)

### [1.12.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.1...v1.12.2) (2024-02-07)

### [1.12.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.12.0...v1.12.1) (2024-02-07)

## [1.12.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.13...v1.12.0) (2024-02-07)

### [1.11.35-alpha.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.11...v1.11.35-alpha.13) (2024-02-07)

### [1.11.35-alpha.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.11...v1.11.35-alpha.12) (2024-02-07)

### [1.11.35-alpha.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.10...v1.11.35-alpha.11) (2024-02-06)

### [1.11.54](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.9...v1.11.54) (2024-02-05)

### [1.11.53](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.52...v1.11.53) (2024-02-01)

### [1.11.35-alpha.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.9...v1.11.35-alpha.10) (2024-02-06)

### [1.11.35-alpha.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.8...v1.11.35-alpha.9) (2024-02-05)

### [1.11.35-alpha.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.7...v1.11.35-alpha.8) (2024-02-02)

### [1.11.35-alpha.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.52...v1.11.35-alpha.7) (2024-02-01)

### [1.11.35-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.2...v1.11.35-alpha.3) (2024-01-12)

### [1.11.35-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.39...v1.11.35-alpha.2) (2024-01-10)

### [1.11.35-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.0...v1.11.35-alpha.1) (2023-12-27)

### [1.11.35-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.34...v1.11.35-alpha.0) (2023-12-26)

### [1.11.35-alpha.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.52...v1.11.35-alpha.6) (2024-02-01)

### [1.11.35-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.2...v1.11.35-alpha.3) (2024-01-12)

### [1.11.35-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.39...v1.11.35-alpha.2) (2024-01-10)

### [1.11.35-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.0...v1.11.35-alpha.1) (2023-12-27)

### [1.11.35-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.34...v1.11.35-alpha.0) (2023-12-26)

### [1.11.35-alpha.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.52...v1.11.35-alpha.5) (2024-02-01)

### [1.11.35-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.2...v1.11.35-alpha.3) (2024-01-12)

### [1.11.35-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.39...v1.11.35-alpha.2) (2024-01-10)

### [1.11.35-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.0...v1.11.35-alpha.1) (2023-12-27)

### [1.11.35-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.34...v1.11.35-alpha.0) (2023-12-26)

### [1.11.35-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.52...v1.11.35-alpha.4) (2024-02-01)

### [1.11.35-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.2...v1.11.35-alpha.3) (2024-01-12)

### [1.11.35-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.39...v1.11.35-alpha.2) (2024-01-10)

### [1.11.35-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.0...v1.11.35-alpha.1) (2023-12-27)

### [1.11.35-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.34...v1.11.35-alpha.0) (2023-12-26)

### [1.11.35-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.2...v1.11.35-alpha.3) (2024-01-12)

### [1.11.35-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.1...v1.11.35-alpha.2) (2024-01-10)

### [1.11.35-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35-alpha.0...v1.11.35-alpha.1) (2023-12-27)

### [1.11.35-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.34...v1.11.35-alpha.0) (2023-12-26)
### [1.11.54](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.53...v1.11.54) (2024-02-05)

### [1.11.53](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.52...v1.11.53) (2024-02-01)

### [1.11.52](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.51...v1.11.52) (2024-01-31)

### [1.11.51](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.50...v1.11.51) (2024-01-30)

### [1.11.50](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.49...v1.11.50) (2024-01-26)

### [1.11.49](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.48...v1.11.49) (2024-01-26)

### [1.11.48](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.47...v1.11.48) (2024-01-25)

### [1.11.47](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.46...v1.11.47) (2024-01-22)

### [1.11.46](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.45...v1.11.46) (2024-01-19)

### [1.11.45](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.44...v1.11.45) (2024-01-18)

### [1.11.44](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.43...v1.11.44) (2024-01-17)

### [1.11.43](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.42...v1.11.43) (2024-01-17)

### [1.11.42](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.41...v1.11.42) (2024-01-16)

### [1.11.41](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.40...v1.11.41) (2024-01-15)

### [1.11.40](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.39...v1.11.40) (2024-01-12)

### [1.11.39](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.38...v1.11.39) (2024-01-05)

### [1.11.38](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.37...v1.11.38) (2024-01-04)

### [1.11.37](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.36...v1.11.37) (2024-01-04)

### [1.11.36](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.35...v1.11.36) (2023-12-28)

### [1.11.35](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.34...v1.11.35) (2023-12-27)

### [1.11.34](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.33...v1.11.34) (2023-12-21)

### [1.11.33](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.32...v1.11.33) (2023-12-21)


### Bug Fixes

* add suspense to prevent breaking when changing resolution. add support to highlight element from constructor ([6b90ac3](https://github.com/TropixInc/w3block-ui-sdk/commit/6b90ac32029a38bc6ff6575f06317ad7feea9756))

### [1.11.32](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.31...v1.11.32) (2023-12-19)

### [1.11.31](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.30...v1.11.31) (2023-12-18)

### [1.11.30](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.29...v1.11.30) (2023-12-18)

### [1.11.29](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.27...v1.11.29) (2023-12-18)

### [1.11.28](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.27...v1.11.28) (2023-12-18)

### [1.11.27](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.26...v1.11.27) (2023-12-15)


### Features

* add dynamic string to banner ([58550e4](https://github.com/TropixInc/w3block-ui-sdk/commit/58550e412f29d831bc65f10e657f5c87623696f2))

### [1.11.26](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.25...v1.11.26) (2023-12-12)

### [1.11.25](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.24...v1.11.25) (2023-12-08)


### Features

* add dynamic text replacement hook ([e93d049](https://github.com/TropixInc/w3block-ui-sdk/commit/e93d049ba2606bc0b34bf5b3c66d3e3677f8a6df))
* add dynamic text replacement hook ([98bd50c](https://github.com/TropixInc/w3block-ui-sdk/commit/98bd50c5af519136723b7f6054e76ffd68537b0b))

### [1.11.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.23...v1.11.24) (2023-12-06)

### [1.11.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.22...v1.11.23) (2023-12-02)

### [1.11.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.21...v1.11.22) (2023-12-01)

### [1.11.21](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.20...v1.11.21) (2023-11-29)

### [1.11.20](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.19...v1.11.20) (2023-11-27)

### [1.11.19](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.18...v1.11.19) (2023-11-27)

### [1.11.18](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.17...v1.11.18) (2023-11-25)

### [1.11.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.16...v1.11.17) (2023-11-23)

### [1.11.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.15...v1.11.16) (2023-11-23)

### [1.11.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.14...v1.11.15) (2023-11-22)

### [1.11.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.13...v1.11.14) (2023-11-20)

### [1.11.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.12...v1.11.13) (2023-11-17)

### [1.11.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.11...v1.11.12) (2023-11-16)

### [1.11.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.10...v1.11.11) (2023-11-16)

### [1.11.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.9...v1.11.10) (2023-11-16)

### [1.11.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.8...v1.11.9) (2023-11-14)

### [1.11.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.6...v1.11.8) (2023-11-14)
### [1.11.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.6...v1.11.7) (2023-11-14)

### [1.11.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.5...v1.11.6) (2023-11-13)

### [1.11.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.4...v1.11.5) (2023-11-13)

### [1.11.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.5-alpha.1...v1.11.4) (2023-11-13)

### [1.11.5-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.5-alpha.0...v1.11.5-alpha.1) (2023-11-13)

### [1.11.5-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.3...v1.11.5-alpha.0) (2023-11-13)

### [1.11.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.2...v1.11.3) (2023-11-13)

### [1.11.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.3...v1.11.2) (2023-11-10)

### [1.11.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.0...v1.11.1) (2023-11-10)

## [1.11.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.2...v1.11.0) (2023-11-09)

### [1.10.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.1...v1.10.3) (2023-11-03)

### [1.10.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.10.1...v1.10.2) (2023-11-01)

### [1.10.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.10.0...v1.10.1) (2023-10-27)

## [1.10.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.0...v1.10.0) (2023-10-24)

### [1.9.34-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.2...v1.9.34-alpha.3) (2023-11-10)

### [1.9.34-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.1...v1.9.34-alpha.2) (2023-11-09)
### [1.11.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.11.0...v1.11.1) (2023-11-10)

## [1.11.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.2...v1.11.0) (2023-11-09)

### [1.10.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.1...v1.10.3) (2023-11-03)

### [1.10.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.10.1...v1.10.2) (2023-11-01)

### [1.10.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.10.0...v1.10.1) (2023-10-27)

## [1.10.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.0...v1.10.0) (2023-10-24)

### [1.10.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.10.2...v1.10.3) (2023-11-03)

### [1.10.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.10.1...v1.10.2) (2023-11-01)

### [1.10.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.10.0...v1.10.1) (2023-10-27)

## [1.10.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.34-alpha.0...v1.10.0) (2023-10-24)

### [1.9.34-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.33...v1.9.34-alpha.0) (2023-10-24)

### [1.9.25-alpha.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.9...v1.9.25-alpha.10) (2023-10-19)

### [1.9.25-alpha.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.32...v1.9.25-alpha.9) (2023-10-19)

### [1.9.25-alpha.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.7...v1.9.25-alpha.8) (2023-10-10)

### [1.9.25-alpha.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.6...v1.9.25-alpha.7) (2023-10-10)

### [1.9.25-alpha.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.30...v1.9.25-alpha.6) (2023-10-06)

### [1.9.25-alpha.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.4...v1.9.25-alpha.5) (2023-10-05)

### [1.9.25-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.29...v1.9.25-alpha.4) (2023-10-05)

### [1.9.25-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.28...v1.9.25-alpha.3) (2023-10-04)

### [1.9.25-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.1...v1.9.25-alpha.2) (2023-10-02)

### [1.9.25-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.0...v1.9.25-alpha.1) (2023-10-02)

### [1.9.25-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.24...v1.9.25-alpha.0) (2023-10-02)

### [1.9.25-alpha.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.9...v1.9.25-alpha.10) (2023-10-19)

### [1.9.25-alpha.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.8...v1.9.25-alpha.9) (2023-10-19)

### [1.9.25-alpha.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.7...v1.9.25-alpha.8) (2023-10-10)

### [1.9.25-alpha.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.6...v1.9.25-alpha.7) (2023-10-10)

### [1.9.25-alpha.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.5...v1.9.25-alpha.6) (2023-10-06)

### [1.9.25-alpha.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.4...v1.9.25-alpha.5) (2023-10-05)

### [1.9.25-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.3...v1.9.25-alpha.4) (2023-10-05)

### [1.9.25-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.2...v1.9.25-alpha.3) (2023-10-04)

### [1.9.25-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.1...v1.9.25-alpha.2) (2023-10-02)

### [1.9.25-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.25-alpha.0...v1.9.25-alpha.1) (2023-10-02)

### [1.9.25-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.24...v1.9.25-alpha.0) (2023-10-02)

### [1.9.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.23...v1.9.24) (2023-09-26)

### [1.9.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.22...v1.9.23) (2023-09-21)

### [1.9.17-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.17-alpha.2...v1.9.17-alpha.3) (2023-09-20)

### [1.9.17-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.20...v1.9.17-alpha.2) (2023-09-20)

### [1.9.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.21...v1.9.22) (2023-09-21)

### [1.9.21](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.20...v1.9.21) (2023-09-21)

### [1.9.20](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.19...v1.9.20) (2023-09-20)

### [1.9.17-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.17-alpha.2...v1.9.17-alpha.3) (2023-09-20)

### [1.9.17-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.17-alpha.1...v1.9.17-alpha.2) (2023-09-20)

### [1.9.17-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.18...v1.9.17-alpha.1) (2023-09-20)

### [1.9.17-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.17...v1.9.17-alpha.0) (2023-09-18)

### [1.9.19](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.18...v1.9.19) (2023-09-20)

### [1.9.18](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.17...v1.9.18) (2023-09-19)


### Bug Fixes

* adjusts on checkout and productPage ([f01222b](https://github.com/TropixInc/w3block-ui-sdk/commit/f01222b38da6f7ac07391eda505afd8b42e5a50f))

### [1.9.17](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.16...v1.9.17) (2023-09-14)

### [1.9.16](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.15...v1.9.16) (2023-09-14)

### [1.9.15](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.14...v1.9.15) (2023-09-14)

### [1.9.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.13...v1.9.14) (2023-09-14)

### [1.9.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.12...v1.9.13) (2023-09-14)

### [1.9.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.11...v1.9.12) (2023-09-14)

### [1.9.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.10...v1.9.11) (2023-09-14)

### [1.9.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.9...v1.9.10) (2023-09-13)

### [1.9.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.8...v1.9.9) (2023-09-13)

## [1.10.0-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.7...v1.10.0-alpha.1) (2023-09-12)

## [1.10.0-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.5...v1.10.0-alpha.0) (2023-09-06)

### [1.9.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.7...v1.9.8) (2023-09-12)

### [1.9.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.6...v1.9.7) (2023-09-06)

### [1.9.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.5...v1.9.6) (2023-09-06)

### [1.9.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.4...v1.9.5) (2023-09-06)

### [1.9.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.3...v1.9.4) (2023-09-05)

### [1.9.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.2...v1.9.3) (2023-09-01)

### [1.9.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.9.1...v1.9.2) (2023-09-01)

## [1.9.0-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.9...v1.9.0-alpha.0) (2023-08-28)


### Features

* Input selector ([#220](https://github.com/TropixInc/w3block-ui-sdk/issues/220)) ([94d11b7](https://github.com/TropixInc/w3block-ui-sdk/commit/94d11b7e443234c2922120da2438fb1aa2daea42))

### [1.9.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.9...v1.9.1) (2023-08-31)

## [1.9.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.9...v1.9.0) (2023-08-31)

### [1.8.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.8...v1.8.9) (2023-08-25)

### [1.8.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.7...v1.8.8) (2023-08-24)

### [1.8.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.6...v1.8.7) (2023-08-24)

### [1.8.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.5...v1.8.6) (2023-08-24)

### [1.8.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.4...v1.8.5) (2023-08-23)

### [1.8.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.4...v1.8.5) (2023-08-23)

### [1.8.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.3...v1.8.4) (2023-08-23)

### [1.8.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.3-alpha.0...v1.8.3) (2023-08-23)

### [1.8.3-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.0-alpha.0...v1.8.3-alpha.0) (2023-08-23)

### [1.8.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.1...v1.8.2) (2023-08-23)

### [1.8.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.0...v1.8.1) (2023-08-22)

## [1.8.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.2-alpha.1...v1.8.0) (2023-08-22)

### [1.7.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.1...v1.7.2) (2023-08-15)

### [1.8.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.1...v1.8.2) (2023-08-23)

### [1.8.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.8.0...v1.8.1) (2023-08-22)

## [1.8.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.2-alpha.1...v1.8.0) (2023-08-22)


### Features

* changes on checkIn and listing benefits ([#221](https://github.com/TropixInc/w3block-ui-sdk/issues/221)) ([b651e4b](https://github.com/TropixInc/w3block-ui-sdk/commit/b651e4bafd09dceec2553d2ba191e621fd473b57))

### [1.7.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.1...v1.7.2) (2023-08-15)

### [1.7.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.1...v1.7.2) (2023-08-15)
### [1.7.2-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.2-alpha.0...v1.7.2-alpha.1) (2023-08-18)

### [1.7.2-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.1...v1.7.2-alpha.0) (2023-08-18)

### [1.7.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.0...v1.7.1) (2023-08-03)

## [1.7.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.0-alpha.2...v1.7.0) (2023-08-03)

### [1.6.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.0-alpha.0...v1.6.1) (2023-08-03)

## [1.7.0-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.0-alpha.1...v1.7.0-alpha.2) (2023-08-03)

## [1.7.0-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.7.0-alpha.0...v1.7.0-alpha.1) (2023-08-03)

## [1.7.0-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.6.0...v1.7.0-alpha.0) (2023-08-02)


### Features

* transfer token and new kyc input ([#219](https://github.com/TropixInc/w3block-ui-sdk/issues/219)) ([5805237](https://github.com/TropixInc/w3block-ui-sdk/commit/580523711b86412473df5bea6e7ae064fb0eac82))

### [1.6.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.6.0...v1.6.1) (2023-08-03)

## [1.6.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.8...v1.6.0) (2023-07-31)

### [1.5.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.7...v1.5.8) (2023-07-28)

### [1.5.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.5...v1.5.7) (2023-07-26)

### [1.5.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.5...v1.5.6) (2023-07-26)

### [1.5.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.4...v1.5.5) (2023-07-24)

### [1.5.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.3...v1.5.4) (2023-07-20)

### [1.5.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.2...v1.5.3) (2023-07-19)


### Bug Fixes

* adjusts on pix payment ([ba26e71](https://github.com/TropixInc/w3block-ui-sdk/commit/ba26e71cb9a4966f9a565bb283da9ececf084963))

### [1.5.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.1...v1.5.2) (2023-07-19)

### [1.5.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.5.0...v1.5.1) (2023-07-19)


### Bug Fixes

* delete product on cart ([95701e4](https://github.com/TropixInc/w3block-ui-sdk/commit/95701e43b55cd7a6d6301f7ad66ef773eac3fffe))

## [1.5.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.4.2-alpha.1...v1.5.0) (2023-07-17)


### Features

* product variants ([#217](https://github.com/TropixInc/w3block-ui-sdk/issues/217)) ([3d8ada5](https://github.com/TropixInc/w3block-ui-sdk/commit/3d8ada5f7603830f5693ef8f5cb452d08338ae83))

### [1.4.2-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.4.2-alpha.0...v1.4.2-alpha.1) (2023-07-17)

### [1.4.2-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.4.1...v1.4.2-alpha.0) (2023-07-17)

### [1.4.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.4.0...v1.4.1) (2023-07-13)

## [1.4.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.14...v1.4.0) (2023-07-12)

### [1.3.13-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.12...v1.3.13-alpha.0) (2023-07-10)

### [1.3.4-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.0-alpha.2...v1.3.4-alpha.0) (2023-07-05)

## [1.3.0-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.4...v1.3.0-alpha.2) (2023-07-05)

## [1.3.0-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.0-alpha.0...v1.3.0-alpha.1) (2023-07-03)

### [1.3.14](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.13...v1.3.14) (2023-07-12)

### [1.3.13](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.12...v1.3.13) (2023-07-10)

### [1.3.12](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.11...v1.3.12) (2023-07-07)

### [1.3.11](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.10...v1.3.11) (2023-07-07)

### [1.3.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.9...v1.3.10) (2023-07-07)

### [1.3.9](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.8...v1.3.9) (2023-07-07)

### [1.3.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.7...v1.3.8) (2023-07-07)

### [1.3.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.6...v1.3.7) (2023-07-07)

### [1.3.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.5...v1.3.6) (2023-07-07)


### Bug Fixes

* fixes on discount ([#215](https://github.com/TropixInc/w3block-ui-sdk/issues/215)) ([651540d](https://github.com/TropixInc/w3block-ui-sdk/commit/651540d900bec53ce1b9e4e684615d0193c6d6be))

### [1.3.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.4...v1.3.5) (2023-07-05)


### Bug Fixes

* discount on product page ([557ef0a](https://github.com/TropixInc/w3block-ui-sdk/commit/557ef0a30424a5938e6e887ba19319eab93951d6))

### [1.3.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.3...v1.3.4) (2023-07-05)


### Bug Fixes

* adjusts on coupons and discounts ([#214](https://github.com/TropixInc/w3block-ui-sdk/issues/214)) ([4d9c8cc](https://github.com/TropixInc/w3block-ui-sdk/commit/4d9c8cc8ea42ab326310325e2bbcb7ea9fe334d5))

### [1.3.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.2...v1.3.3) (2023-07-04)

### [1.3.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.2-alpha.0...v1.3.2) (2023-07-04)

### [1.3.2-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.1...v1.3.2-alpha.0) (2023-07-04)

### [1.3.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.0-alpha.0...v1.3.1) (2023-07-03)

## [1.3.0-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.0-alpha.1...v1.3.0-alpha.2) (2023-07-05)

## [1.3.0-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.0-alpha.0...v1.3.0-alpha.1) (2023-07-03)

## [1.3.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.3.0-alpha.0...v1.3.0) (2023-07-03)


### Features

* added coupon ([#213](https://github.com/TropixInc/w3block-ui-sdk/issues/213)) ([2c9ce1a](https://github.com/TropixInc/w3block-ui-sdk/commit/2c9ce1aa45d66a29c4da274dd6c02baabdd8699e))

### [1.2.8](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.7...v1.2.8) (2023-06-27)

### [1.2.7](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.6...v1.2.7) (2023-06-26)

### [1.2.6](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.5...v1.2.6) (2023-06-26)

### [1.2.5](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.4...v1.2.5) (2023-06-26)

### [1.2.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.3...v1.2.4) (2023-06-26)

### [1.2.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.2...v1.2.3) (2023-06-26)

### [1.2.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.1...v1.2.2) (2023-06-26)


### Bug Fixes

* adjusts on user integration ([#210](https://github.com/TropixInc/w3block-ui-sdk/issues/210)) ([9b9d192](https://github.com/TropixInc/w3block-ui-sdk/commit/9b9d192ac9fc61be11e86dd5c848634ae21c561f))

### [1.2.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.0-alpha.4...v1.2.1) (2023-06-23)

## [1.2.0-alpha.4](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.0-alpha.3...v1.2.0-alpha.4) (2023-06-23)

## [1.2.0-alpha.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.2.0-alpha.2...v1.2.0-alpha.3) (2023-06-23)

## [1.2.0-alpha.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.1.3...v1.2.0-alpha.2) (2023-06-23)


### Features

* created free token sale ([#204](https://github.com/TropixInc/w3block-ui-sdk/issues/204)) ([6bedafd](https://github.com/TropixInc/w3block-ui-sdk/commit/6bedafd807f93c998e6746ff61ddeb0dbf63e34d))


### Bug Fixes

* integration ([#207](https://github.com/TropixInc/w3block-ui-sdk/issues/207)) ([a61c287](https://github.com/TropixInc/w3block-ui-sdk/commit/a61c28763a157cd48ec40b7ce5632acc07cd897f))

### [1.0.1-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.0...v1.0.1-alpha.0) (2023-06-20)

## [1.2.0-alpha.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.1.3...v1.2.0-alpha.1) (2023-06-23)


### Features

* created free token sale ([#204](https://github.com/TropixInc/w3block-ui-sdk/issues/204)) ([6bedafd](https://github.com/TropixInc/w3block-ui-sdk/commit/6bedafd807f93c998e6746ff61ddeb0dbf63e34d))


### Bug Fixes

* integration ([#207](https://github.com/TropixInc/w3block-ui-sdk/issues/207)) ([a61c287](https://github.com/TropixInc/w3block-ui-sdk/commit/a61c28763a157cd48ec40b7ce5632acc07cd897f))

### [1.0.1-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.0...v1.0.1-alpha.0) (2023-06-20)

## [1.2.0-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.1.3...v1.2.0-alpha.0) (2023-06-23)


### Features

* created free token sale ([#204](https://github.com/TropixInc/w3block-ui-sdk/issues/204)) ([6bedafd](https://github.com/TropixInc/w3block-ui-sdk/commit/6bedafd807f93c998e6746ff61ddeb0dbf63e34d))


### Bug Fixes

* integration ([#207](https://github.com/TropixInc/w3block-ui-sdk/issues/207)) ([a61c287](https://github.com/TropixInc/w3block-ui-sdk/commit/a61c28763a157cd48ec40b7ce5632acc07cd897f))

### [1.0.1-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.0...v1.0.1-alpha.0) (2023-06-20)

### [1.1.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.1.2...v1.1.3) (2023-06-22)


### Bug Fixes

* checkout ([#206](https://github.com/TropixInc/w3block-ui-sdk/issues/206)) ([880ad88](https://github.com/TropixInc/w3block-ui-sdk/commit/880ad88af37176399edad57c46172a8fd95611f9))

### [1.1.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.1.1...v1.1.2) (2023-06-21)

### [1.1.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.1.0...v1.1.1) (2023-06-21)

## [1.1.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.3...v1.1.0) (2023-06-21)


### Features

* added free token ([#205](https://github.com/TropixInc/w3block-ui-sdk/issues/205)) ([95959b1](https://github.com/TropixInc/w3block-ui-sdk/commit/95959b11f0b7e681c0a021064cb0da67d2eaeca3))

### [1.0.3](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.2...v1.0.3) (2023-06-21)

### [1.0.2](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.1...v1.0.2) (2023-06-21)

### [1.0.1-alpha.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.0...v1.0.1-alpha.0) (2023-06-20)
### [1.0.1](https://github.com/TropixInc/w3block-ui-sdk/compare/v1.0.0...v1.0.1) (2023-06-21)

## [1.0.0](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.315...v1.0.0) (2023-06-20)

### [0.1.1-alpha.315](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.314...v0.1.1-alpha.315) (2023-06-19)

### [0.1.1-alpha.314](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.313...v0.1.1-alpha.314) (2023-06-19)

### [0.1.1-alpha.313](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.312...v0.1.1-alpha.313) (2023-06-16)

### [0.1.1-alpha.312](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.311...v0.1.1-alpha.312) (2023-06-16)

### [0.1.1-alpha.311](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.310...v0.1.1-alpha.311) (2023-06-16)

### [0.1.1-alpha.310](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.309...v0.1.1-alpha.310) (2023-06-15)

### [0.1.1-alpha.309](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.308...v0.1.1-alpha.309) (2023-06-15)


### Bug Fixes

* adjusted checkout preview ([#203](https://github.com/TropixInc/w3block-ui-sdk/issues/203)) ([719da55](https://github.com/TropixInc/w3block-ui-sdk/commit/719da55a63ffd1eb689b951151167e1718e0f8aa))

### [0.1.1-alpha.308](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.307...v0.1.1-alpha.308) (2023-06-12)

### [0.1.1-alpha.307](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.306...v0.1.1-alpha.307) (2023-06-07)

### [0.1.1-alpha.306](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.305...v0.1.1-alpha.306) (2023-06-07)

### [0.1.1-alpha.305](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.304...v0.1.1-alpha.305) (2023-06-07)

### [0.1.1-alpha.304](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.303...v0.1.1-alpha.304) (2023-06-07)

### [0.1.1-alpha.303](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.302...v0.1.1-alpha.303) (2023-06-06)

### [0.1.1-alpha.302](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.301...v0.1.1-alpha.302) (2023-06-05)

### [0.1.1-alpha.301](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.300...v0.1.1-alpha.301) (2023-06-05)

### [0.1.1-alpha.300](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.299...v0.1.1-alpha.300) (2023-06-05)

### [0.1.1-alpha.299](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.298...v0.1.1-alpha.299) (2023-06-02)

### [0.1.1-alpha.298](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.297...v0.1.1-alpha.298) (2023-06-02)

### [0.1.1-alpha.297](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.296...v0.1.1-alpha.297) (2023-06-01)

### [0.1.1-alpha.296](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.295...v0.1.1-alpha.296) (2023-06-01)

### [0.1.1-alpha.295](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.294...v0.1.1-alpha.295) (2023-06-01)


### Bug Fixes

* adjusts on product integration ([#201](https://github.com/TropixInc/w3block-ui-sdk/issues/201)) ([1eec76a](https://github.com/TropixInc/w3block-ui-sdk/commit/1eec76a266b877fb819cc562b73526531019bc8d))

### [0.1.1-alpha.294](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.293...v0.1.1-alpha.294) (2023-06-01)

### [0.1.1-alpha.293](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.292...v0.1.1-alpha.293) (2023-05-31)

### [0.1.1-alpha.292](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.291...v0.1.1-alpha.292) (2023-05-31)

### [0.1.1-alpha.291](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.290...v0.1.1-alpha.291) (2023-05-31)

### [0.1.1-alpha.290](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.289...v0.1.1-alpha.290) (2023-05-30)


### Features

* added product integration ([#200](https://github.com/TropixInc/w3block-ui-sdk/issues/200)) ([89e403a](https://github.com/TropixInc/w3block-ui-sdk/commit/89e403a9ff3be40f522d1feaa7d2638ba47b0d1e))

### [0.1.1-alpha.289](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.288...v0.1.1-alpha.289) (2023-05-25)

### [0.1.1-alpha.288](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.287...v0.1.1-alpha.288) (2023-05-24)

### [0.1.1-alpha.287](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.286...v0.1.1-alpha.287) (2023-05-23)

### [0.1.1-alpha.286](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.285...v0.1.1-alpha.286) (2023-05-23)

### [0.1.1-alpha.285](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.284...v0.1.1-alpha.285) (2023-05-23)

### [0.1.1-alpha.284](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.283...v0.1.1-alpha.284) (2023-05-22)

### [0.1.1-alpha.283](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.282...v0.1.1-alpha.283) (2023-05-22)

### [0.1.1-alpha.282](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.281...v0.1.1-alpha.282) (2023-05-22)

### [0.1.1-alpha.281](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.280...v0.1.1-alpha.281) (2023-05-22)

### [0.1.1-alpha.280](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.279...v0.1.1-alpha.280) (2023-05-22)

### [0.1.1-alpha.279](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.278...v0.1.1-alpha.279) (2023-05-22)

### [0.1.1-alpha.278](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.277...v0.1.1-alpha.278) (2023-05-19)

### [0.1.1-alpha.277](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.276...v0.1.1-alpha.277) (2023-05-19)

### [0.1.1-alpha.276](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.275...v0.1.1-alpha.276) (2023-05-18)

### [0.1.1-alpha.275](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.274...v0.1.1-alpha.275) (2023-05-18)

### [0.1.1-alpha.274](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.273...v0.1.1-alpha.274) (2023-05-18)

### [0.1.1-alpha.273](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.272...v0.1.1-alpha.273) (2023-05-18)

### [0.1.1-alpha.272](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.271...v0.1.1-alpha.272) (2023-05-18)

### [0.1.1-alpha.271](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.270...v0.1.1-alpha.271) (2023-05-18)

### [0.1.1-alpha.270](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.269...v0.1.1-alpha.270) (2023-05-18)

### [0.1.1-alpha.269](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.268...v0.1.1-alpha.269) (2023-05-16)


### Bug Fixes

* fix tenant integration ([#198](https://github.com/TropixInc/w3block-ui-sdk/issues/198)) ([0afad3c](https://github.com/TropixInc/w3block-ui-sdk/commit/0afad3c832c60741d0c62bf2f5ccbc49647ce2b0))

### [0.1.1-alpha.268](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.267...v0.1.1-alpha.268) (2023-05-15)


### Features

* added tenant integration feat ([#195](https://github.com/TropixInc/w3block-ui-sdk/issues/195)) ([872d482](https://github.com/TropixInc/w3block-ui-sdk/commit/872d482b07773d0820ad6948f304a8e242a53d0b))

### [0.1.1-alpha.267](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.266...v0.1.1-alpha.267) (2023-05-12)

### [0.1.1-alpha.266](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.265...v0.1.1-alpha.266) (2023-05-09)

### [0.1.1-alpha.265](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.264...v0.1.1-alpha.265) (2023-05-09)

### [0.1.1-alpha.264](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.263...v0.1.1-alpha.264) (2023-05-09)

### [0.1.1-alpha.263](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.262...v0.1.1-alpha.263) (2023-05-06)

### [0.1.1-alpha.262](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.261...v0.1.1-alpha.262) (2023-05-05)

### [0.1.1-alpha.261](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.260...v0.1.1-alpha.261) (2023-05-05)

### [0.1.1-alpha.260](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.259...v0.1.1-alpha.260) (2023-05-04)

### [0.1.1-alpha.259](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.258...v0.1.1-alpha.259) (2023-05-04)

### [0.1.1-alpha.258](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.257...v0.1.1-alpha.258) (2023-05-04)

### [0.1.1-alpha.257](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.256...v0.1.1-alpha.257) (2023-05-04)

### [0.1.1-alpha.256](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.255...v0.1.1-alpha.256) (2023-05-04)


### Bug Fixes

* adjusts on constructor ([#191](https://github.com/TropixInc/w3block-ui-sdk/issues/191)) ([1844ece](https://github.com/TropixInc/w3block-ui-sdk/commit/1844ece044dba758f5a0ad3e2888e1376db624f9))

### [0.1.1-alpha.255](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.254...v0.1.1-alpha.255) (2023-05-03)

### [0.1.1-alpha.254](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.253...v0.1.1-alpha.254) (2023-05-03)

### [0.1.1-alpha.253](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.252...v0.1.1-alpha.253) (2023-05-03)

### [0.1.1-alpha.252](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.251...v0.1.1-alpha.252) (2023-05-03)

### [0.1.1-alpha.251](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.250...v0.1.1-alpha.251) (2023-05-02)

### [0.1.1-alpha.250](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.249...v0.1.1-alpha.250) (2023-05-01)

### [0.1.1-alpha.249](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.248...v0.1.1-alpha.249) (2023-05-01)

### [0.1.1-alpha.248](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.247...v0.1.1-alpha.248) (2023-04-28)

### [0.1.1-alpha.247](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.246...v0.1.1-alpha.247) (2023-04-28)

### [0.1.1-alpha.246](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.245...v0.1.1-alpha.246) (2023-04-28)

### [0.1.1-alpha.244](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.243...v0.1.1-alpha.244) (2023-04-26)


### Bug Fixes

* input date ([3b80eb9](https://github.com/TropixInc/w3block-ui-sdk/commit/3b80eb913c5e5dea8025eeafd22c0abd2b50d367))

### [0.1.1-alpha.243](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.242...v0.1.1-alpha.243) (2023-04-25)

### [0.1.1-alpha.242](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.240...v0.1.1-alpha.242) (2023-04-24)

### [0.1.1-alpha.241](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.240...v0.1.1-alpha.241) (2023-04-24)

### [0.1.1-alpha.240](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.239...v0.1.1-alpha.240) (2023-04-24)

### [0.1.1-alpha.239](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.238...v0.1.1-alpha.239) (2023-04-24)

### [0.1.1-alpha.238](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.237...v0.1.1-alpha.238) (2023-04-19)

### [0.1.1-alpha.237](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.236...v0.1.1-alpha.237) (2023-04-19)


### Bug Fixes

* adjusted tokens card interaction with external tokens ([#184](https://github.com/TropixInc/w3block-ui-sdk/issues/184)) ([09c5daf](https://github.com/TropixInc/w3block-ui-sdk/commit/09c5daf993c0fb7e1d77fb4da169b83b581bfa00))

### [0.1.1-alpha.236](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.235...v0.1.1-alpha.236) (2023-04-19)

### [0.1.1-alpha.235](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.234...v0.1.1-alpha.235) (2023-04-19)


### Bug Fixes

* **pe-262:** adjusts on cards and footer ([#183](https://github.com/TropixInc/w3block-ui-sdk/issues/183)) ([59d70f3](https://github.com/TropixInc/w3block-ui-sdk/commit/59d70f31143698a8f5c3e7bd777dd69ecdb79590))

### [0.1.1-alpha.234](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.233...v0.1.1-alpha.234) (2023-04-17)

### [0.1.1-alpha.233](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.232...v0.1.1-alpha.233) (2023-04-17)

### [0.1.1-alpha.232](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.231...v0.1.1-alpha.232) (2023-04-17)

### [0.1.1-alpha.231](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.230...v0.1.1-alpha.231) (2023-04-17)

### [0.1.1-alpha.230](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.229...v0.1.1-alpha.230) (2023-04-17)

### [0.1.1-alpha.229](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.228...v0.1.1-alpha.229) (2023-04-17)

### [0.1.1-alpha.228](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.227...v0.1.1-alpha.228) (2023-04-17)


### Bug Fixes

* **pe-259:** adjusts on product page ([#179](https://github.com/TropixInc/w3block-ui-sdk/issues/179)) ([1e93441](https://github.com/TropixInc/w3block-ui-sdk/commit/1e93441051c8550592b6ee0dfa41902472cdf10a))

### [0.1.1-alpha.227](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.226...v0.1.1-alpha.227) (2023-04-17)

### [0.1.1-alpha.226](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.225...v0.1.1-alpha.226) (2023-04-14)

### [0.1.1-alpha.225](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.224...v0.1.1-alpha.225) (2023-04-14)

### [0.1.1-alpha.224](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.223...v0.1.1-alpha.224) (2023-04-14)

### [0.1.1-alpha.223](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.222...v0.1.1-alpha.223) (2023-04-14)

### [0.1.1-alpha.222](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.221...v0.1.1-alpha.222) (2023-04-14)

### [0.1.1-alpha.221](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.220...v0.1.1-alpha.221) (2023-04-14)

### [0.1.1-alpha.220](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.219...v0.1.1-alpha.220) (2023-04-14)

### [0.1.1-alpha.219](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.218...v0.1.1-alpha.219) (2023-04-14)

### [0.1.1-alpha.218](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.217...v0.1.1-alpha.218) (2023-04-14)

### [0.1.1-alpha.217](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.216...v0.1.1-alpha.217) (2023-04-14)

### [0.1.1-alpha.216](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.215...v0.1.1-alpha.216) (2023-04-14)

### [0.1.1-alpha.215](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.214...v0.1.1-alpha.215) (2023-04-14)

### [0.1.1-alpha.214](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.213...v0.1.1-alpha.214) (2023-04-14)

### [0.1.1-alpha.213](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.212...v0.1.1-alpha.213) (2023-04-14)

### [0.1.1-alpha.212](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.211...v0.1.1-alpha.212) (2023-04-14)

### [0.1.1-alpha.211](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.210...v0.1.1-alpha.211) (2023-04-13)

### [0.1.1-alpha.210](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.209...v0.1.1-alpha.210) (2023-04-13)


### Bug Fixes

* **np-258:** adjusts on constructor ([#178](https://github.com/TropixInc/w3block-ui-sdk/issues/178)) ([1a043f7](https://github.com/TropixInc/w3block-ui-sdk/commit/1a043f75b2ca85f60bd030c10611a8fb22bef93e))

### [0.1.1-alpha.209](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.208...v0.1.1-alpha.209) (2023-04-13)

### [0.1.1-alpha.208](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.207...v0.1.1-alpha.208) (2023-04-12)


### Bug Fixes

* **np-138:** many corrections on benefit use flow ([#176](https://github.com/TropixInc/w3block-ui-sdk/issues/176)) ([28e7126](https://github.com/TropixInc/w3block-ui-sdk/commit/28e7126680fa4b5b5637e8329eaa97e4436fbff3))

### [0.1.1-alpha.207](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.206...v0.1.1-alpha.207) (2023-04-12)


### Bug Fixes

* **np-138:** code review and dto adjusts ([#175](https://github.com/TropixInc/w3block-ui-sdk/issues/175)) ([070bb96](https://github.com/TropixInc/w3block-ui-sdk/commit/070bb96ebdd45f10bf44d83f9b1729407553c049))

### [0.1.1-alpha.206](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.205...v0.1.1-alpha.206) (2023-04-11)


### Bug Fixes

* **TK-1130:** add valitations in KYC ([2072a56](https://github.com/TropixInc/w3block-ui-sdk/commit/2072a56d2bcecea753ea2a4360dc1f18b84d9842))

### [0.1.1-alpha.205](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.204...v0.1.1-alpha.205) (2023-04-10)


### Features

* **np-138:** changed validation flow ([#173](https://github.com/TropixInc/w3block-ui-sdk/issues/173)) ([639eb2d](https://github.com/TropixInc/w3block-ui-sdk/commit/639eb2d0b1628dff14e74769d73a31c323453033))

### [0.1.1-alpha.204](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.203...v0.1.1-alpha.204) (2023-04-06)


### Bug Fixes

* **TK-1127:** fix redirect ([3fe751d](https://github.com/TropixInc/w3block-ui-sdk/commit/3fe751d7e0ba9c47e14576f2aa7a42f077fc863b))
* **TK-1128:** fix loop in sign ([22ad133](https://github.com/TropixInc/w3block-ui-sdk/commit/22ad133da9568a0c58867151c341105797bb0fa3))

### [0.1.1-alpha.203](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.202...v0.1.1-alpha.203) (2023-04-04)


### Bug Fixes

* **np-137:** fixed validation screen ([#170](https://github.com/TropixInc/w3block-ui-sdk/issues/170)) ([86599cc](https://github.com/TropixInc/w3block-ui-sdk/commit/86599cc311e6b9a7cc5ca7cd419bca7a0764e1a2))

### [0.1.1-alpha.202](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.201...v0.1.1-alpha.202) (2023-03-31)


### Features

* add support for nested tabs on header ([f0f11f4](https://github.com/TropixInc/w3block-ui-sdk/commit/f0f11f4a31708e3eb0387bc22e70be07a6ec154c))


### Bug Fixes

* add types ([189e01e](https://github.com/TropixInc/w3block-ui-sdk/commit/189e01eae996ef700d0b1ae942df86ae36fdda71))
* adjusted kyc inputs ([#169](https://github.com/TropixInc/w3block-ui-sdk/issues/169)) ([82b8ced](https://github.com/TropixInc/w3block-ui-sdk/commit/82b8cedf573fcb26554df94ae9bfa191b2560d40))
* code review changes ([f054e18](https://github.com/TropixInc/w3block-ui-sdk/commit/f054e18927536d4456043671a1da60b678596c49))

### [0.1.1-alpha.201](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.200...v0.1.1-alpha.201) (2023-03-30)


### Features

* add mobile style and content data ([9a81b76](https://github.com/TropixInc/w3block-ui-sdk/commit/9a81b7688ff02116c01c6e9489467bdc0a263b73))
* hide module based on device type ([839022f](https://github.com/TropixInc/w3block-ui-sdk/commit/839022f37b27076351dd484a82cbf9ff4cae40b9))


### Bug Fixes

* code review changes ([1b72001](https://github.com/TropixInc/w3block-ui-sdk/commit/1b720014ba816ee2912ee0a32470e6f32bd6810e))
* **np-134:** Adjusts on benefite-use page ([#168](https://github.com/TropixInc/w3block-ui-sdk/issues/168)) ([c48ba6c](https://github.com/TropixInc/w3block-ui-sdk/commit/c48ba6cd29de5f3625532153f7018334e7ce0cdd))

### [0.1.1-alpha.200](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.199...v0.1.1-alpha.200) (2023-03-28)


### Bug Fixes

* **np133:** adjusts on pass ([#167](https://github.com/TropixInc/w3block-ui-sdk/issues/167)) ([21b3544](https://github.com/TropixInc/w3block-ui-sdk/commit/21b354494eb5e7b2432a512b3094d62bb0b2ecd4))

### [0.1.1-alpha.199](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.198...v0.1.1-alpha.199) (2023-03-27)

### [0.1.1-alpha.198](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.197...v0.1.1-alpha.198) (2023-03-27)

### [0.1.1-alpha.197](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.196...v0.1.1-alpha.197) (2023-03-27)

### [0.1.1-alpha.196](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.195...v0.1.1-alpha.196) (2023-03-27)

### [0.1.1-alpha.195](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.194...v0.1.1-alpha.195) (2023-03-27)

### [0.1.1-alpha.194](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.193...v0.1.1-alpha.194) (2023-03-27)

### [0.1.1-alpha.193](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.192...v0.1.1-alpha.193) (2023-03-27)

### [0.1.1-alpha.192](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.191...v0.1.1-alpha.192) (2023-03-24)


### Bug Fixes

* **TK-1121:** fix redirect signup and implement validations ([965874a](https://github.com/TropixInc/w3block-ui-sdk/commit/965874aee8c04c546e94a4845ad6aa2d79e171fb))

### [0.1.1-alpha.191](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.190...v0.1.1-alpha.191) (2023-03-24)

### [0.1.1-alpha.190](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.189...v0.1.1-alpha.190) (2023-03-24)


### Bug Fixes

* **benefits:** fixed validation ([#165](https://github.com/TropixInc/w3block-ui-sdk/issues/165)) ([027e073](https://github.com/TropixInc/w3block-ui-sdk/commit/027e073628e07463e3ca56dff2bb98533cbd3019))

### [0.1.1-alpha.189](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.188...v0.1.1-alpha.189) (2023-03-24)


### Bug Fixes

* **TK-1116:** fix redirect ([feccb57](https://github.com/TropixInc/w3block-ui-sdk/commit/feccb574568dcc88966ba19989e633c84f6c3559))

### [0.1.1-alpha.188](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.187...v0.1.1-alpha.188) (2023-03-24)


### Bug Fixes

* **benefits:** fixed validation ([#164](https://github.com/TropixInc/w3block-ui-sdk/issues/164)) ([29fdf9f](https://github.com/TropixInc/w3block-ui-sdk/commit/29fdf9fc7b1bce62eded647bd68d8c4f591ceed4))

### [0.1.1-alpha.187](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.186...v0.1.1-alpha.187) (2023-03-23)


### Bug Fixes

* check if is array to map ([#163](https://github.com/TropixInc/w3block-ui-sdk/issues/163)) ([9785194](https://github.com/TropixInc/w3block-ui-sdk/commit/97851948153be681a5e63bc4a8af9f0fed39226a))

### [0.1.1-alpha.186](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.185...v0.1.1-alpha.186) (2023-03-22)

### [0.1.1-alpha.185](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.184...v0.1.1-alpha.185) (2023-03-20)

### [0.1.1-alpha.184](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.183...v0.1.1-alpha.184) (2023-03-20)


### Bug Fixes

* **pe253:** adjusts on header ([#159](https://github.com/TropixInc/w3block-ui-sdk/issues/159)) ([7d4938d](https://github.com/TropixInc/w3block-ui-sdk/commit/7d4938db7808348463c46142e50403aca7d56046))

### [0.1.1-alpha.183](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.182...v0.1.1-alpha.183) (2023-03-20)

### [0.1.1-alpha.182](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.181...v0.1.1-alpha.182) (2023-03-17)


### Features

* add link to media ([fe97e4e](https://github.com/TropixInc/w3block-ui-sdk/commit/fe97e4e4587d3af8eb07d8a0604884bd23fde98a))


### Bug Fixes

* bg color header on mobile ([0e066ae](https://github.com/TropixInc/w3block-ui-sdk/commit/0e066aedc8080a07a7a4778886540e2c4585966d))
* change media name ([84eea30](https://github.com/TropixInc/w3block-ui-sdk/commit/84eea3055a0437fe46cac7ff14ef343cb5292d76))
* **pass:** adjusts on pass ([#158](https://github.com/TropixInc/w3block-ui-sdk/issues/158)) ([8fd65eb](https://github.com/TropixInc/w3block-ui-sdk/commit/8fd65eb007f3dffed6864394696cb7665b8b539f))

### [0.1.1-alpha.181](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.180...v0.1.1-alpha.181) (2023-03-16)


### Bug Fixes

* **np-129:** varios ajustes no pass ([#152](https://github.com/TropixInc/w3block-ui-sdk/issues/152)) ([5832a3b](https://github.com/TropixInc/w3block-ui-sdk/commit/5832a3b6882a94d69c76bc3da7e62d2c56d68581))

### [0.1.1-alpha.180](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.179...v0.1.1-alpha.180) (2023-03-15)

### [0.1.1-alpha.179](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.178...v0.1.1-alpha.179) (2023-03-15)


### Features

* **TK-1111:** implement request information KYC ([2d723f4](https://github.com/TropixInc/w3block-ui-sdk/commit/2d723f4a5363a059cd372d4d60a29cc5f65fdaee))

### [0.1.1-alpha.178](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.177...v0.1.1-alpha.178) (2023-03-15)

### [0.1.1-alpha.177](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.176...v0.1.1-alpha.177) (2023-03-14)

### [0.1.1-alpha.176](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.175...v0.1.1-alpha.176) (2023-03-11)

### [0.1.1-alpha.175](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.174...v0.1.1-alpha.175) (2023-03-11)

### [0.1.1-alpha.174](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.173...v0.1.1-alpha.174) (2023-03-10)

### [0.1.1-alpha.173](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.172...v0.1.1-alpha.173) (2023-03-10)

### [0.1.1-alpha.172](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.171...v0.1.1-alpha.172) (2023-03-10)

### [0.1.1-alpha.171](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.170...v0.1.1-alpha.171) (2023-03-10)


### Features

* add rich text to constructor modules ([96846b0](https://github.com/TropixInc/w3block-ui-sdk/commit/96846b0b79e83c2a139e42f03f83b0dbce194570))


### Bug Fixes

* add video for token checkout ([35e1610](https://github.com/TropixInc/w3block-ui-sdk/commit/35e16109bbdad68b3c41d2c8e149b63bd43da990))
* import order ([d5cbe31](https://github.com/TropixInc/w3block-ui-sdk/commit/d5cbe3111ff94bebd47a9bd99af3769817ee8e38))
* support for videos on banner ([f4a9ab9](https://github.com/TropixInc/w3block-ui-sdk/commit/f4a9ab9176632c97c46e8fa61e1b43de26e1e3ed))
* use image sdk component ([ca10b77](https://github.com/TropixInc/w3block-ui-sdk/commit/ca10b772ed6f10aa4cca0d8aa9752146f9276555))

### [0.1.1-alpha.170](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.169...v0.1.1-alpha.170) (2023-03-09)

### [0.1.1-alpha.169](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.168...v0.1.1-alpha.169) (2023-03-07)

### [0.1.1-alpha.168](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.167...v0.1.1-alpha.168) (2023-03-06)

### [0.1.1-alpha.167](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.166...v0.1.1-alpha.167) (2023-03-06)

### [0.1.1-alpha.166](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.165...v0.1.1-alpha.166) (2023-03-03)

### [0.1.1-alpha.165](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.164...v0.1.1-alpha.165) (2023-03-03)

### [0.1.1-alpha.164](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.163...v0.1.1-alpha.164) (2023-03-02)

### [0.1.1-alpha.163](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.162...v0.1.1-alpha.163) (2023-03-02)

### [0.1.1-alpha.162](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.161...v0.1.1-alpha.162) (2023-03-01)

### [0.1.1-alpha.161](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.160...v0.1.1-alpha.161) (2023-03-01)

### [0.1.1-alpha.160](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.159...v0.1.1-alpha.160) (2023-03-01)

### [0.1.1-alpha.159](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.158...v0.1.1-alpha.159) (2023-03-01)

### [0.1.1-alpha.158](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.157...v0.1.1-alpha.158) (2023-03-01)

### [0.1.1-alpha.157](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.156...v0.1.1-alpha.157) (2023-03-01)

### [0.1.1-alpha.156](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.155...v0.1.1-alpha.156) (2023-03-01)


### Bug Fixes

* **np-111:** adjusted checkin and endsat dates on pass ([#147](https://github.com/TropixInc/w3block-ui-sdk/issues/147)) ([883b718](https://github.com/TropixInc/w3block-ui-sdk/commit/883b7181efc7d6c9315e9edc83f8dd6b225fcb5c))

### [0.1.1-alpha.155](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.154...v0.1.1-alpha.155) (2023-02-27)

### [0.1.1-alpha.154](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.153...v0.1.1-alpha.154) (2023-02-27)


### Features

* add listener for external links clicks ([0dd34db](https://github.com/TropixInc/w3block-ui-sdk/commit/0dd34dbfa052b9daf5f47459b76cfa8224b9753e))
* prevent router push on iframe ([347cfbf](https://github.com/TropixInc/w3block-ui-sdk/commit/347cfbf3888e262313df11c6c5e1720ad8f49619))


### Bug Fixes

* **pe-225:** adjusts on wallet connect ([#146](https://github.com/TropixInc/w3block-ui-sdk/issues/146)) ([6e42457](https://github.com/TropixInc/w3block-ui-sdk/commit/6e424579b08b4b5a41be8987714917f41d8fa525))

### [0.1.1-alpha.153](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.152...v0.1.1-alpha.153) (2023-02-23)

### [0.1.1-alpha.152](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.151...v0.1.1-alpha.152) (2023-02-16)

### [0.1.1-alpha.151](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.150...v0.1.1-alpha.151) (2023-02-16)


### Features

* remove specific font family ([a21e29d](https://github.com/TropixInc/w3block-ui-sdk/commit/a21e29d288609f2e2c8926384ef93a702f1193ef))

### [0.1.1-alpha.150](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.149...v0.1.1-alpha.150) (2023-02-15)


### Features

* add secondary button on banner module ([7b723b7](https://github.com/TropixInc/w3block-ui-sdk/commit/7b723b754e44c83a173f1de01a1f23f78d46e751))
* add spacing properties on all modules ([342507c](https://github.com/TropixInc/w3block-ui-sdk/commit/342507c99b35bdde2606999f226504e864651a98))

### [0.1.1-alpha.149](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.148...v0.1.1-alpha.149) (2023-02-14)


### Bug Fixes

* **integration:** removed unused tags on integration ([#141](https://github.com/TropixInc/w3block-ui-sdk/issues/141)) ([cf69637](https://github.com/TropixInc/w3block-ui-sdk/commit/cf69637e5ec12a7773e3d6ee6aade587a7e5b0a4))

### [0.1.1-alpha.148](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.147...v0.1.1-alpha.148) (2023-02-14)


### Features

* **pe-205:** added midia module on constructor ([#140](https://github.com/TropixInc/w3block-ui-sdk/issues/140)) ([c7bb6a4](https://github.com/TropixInc/w3block-ui-sdk/commit/c7bb6a4c75d9a0407ee4d7540523f14f5e9e4ba6))

### [0.1.1-alpha.147](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.146...v0.1.1-alpha.147) (2023-02-14)

### [0.1.1-alpha.146](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.145...v0.1.1-alpha.146) (2023-02-13)


### Features

* add spacing to banner ([bccee20](https://github.com/TropixInc/w3block-ui-sdk/commit/bccee20ef02b533c2a721320b3159750c641e0e6))
* add spacing to cards component ([d19bb24](https://github.com/TropixInc/w3block-ui-sdk/commit/d19bb24d06f5f917ff8d34c132a84468aca7cf86))
* add spacing to paragraph and image + text ([8494b2b](https://github.com/TropixInc/w3block-ui-sdk/commit/8494b2b267d45a959e24de4c978ffce295c202a5))
* create accordions module ([017f40e](https://github.com/TropixInc/w3block-ui-sdk/commit/017f40ec9b970c80eca3132dbe8696955c1fb211))
* create image plus text component ([0a66511](https://github.com/TropixInc/w3block-ui-sdk/commit/0a66511fd0ca9c26ec17e0fdb39ffce9be51cc0f))
* **pe-204:** added paragraph module on constructor ([#136](https://github.com/TropixInc/w3block-ui-sdk/issues/136)) ([0a68392](https://github.com/TropixInc/w3block-ui-sdk/commit/0a6839275c2d4d8d20ad25c3d84be1e538606717))


### Bug Fixes

* add default colors ([feabecc](https://github.com/TropixInc/w3block-ui-sdk/commit/feabecc7d4a64e042d5803de4f4a51247016744b))
* container accordion style ([158fd26](https://github.com/TropixInc/w3block-ui-sdk/commit/158fd26a03dc8706c733b983aa8b67d007a66b7d))
* max image size ([86fb296](https://github.com/TropixInc/w3block-ui-sdk/commit/86fb2965d6df7949ce4315977c10c7f7e1c93bf1))

### [0.1.1-alpha.145](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.144...v0.1.1-alpha.145) (2023-02-06)

### [0.1.1-alpha.144](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.143...v0.1.1-alpha.144) (2023-02-06)


### Bug Fixes

* add content data for footer ([b283e74](https://github.com/TropixInc/w3block-ui-sdk/commit/b283e740c5183db6544894a0ad9d15fc67fac8e2))
* carousel when items per line is 1 ([d3d7f38](https://github.com/TropixInc/w3block-ui-sdk/commit/d3d7f3871c92bed0a3495dd71746d934a0d9b22c))
* change footer separator line color ([77ac994](https://github.com/TropixInc/w3block-ui-sdk/commit/77ac994cf8ff51e6bf084c52aa37724d485bc742))
* cookies layout and props ([a4ecd5e](https://github.com/TropixInc/w3block-ui-sdk/commit/a4ecd5edea611e631ce8b48e46daa55c315b9532))
* footer layout and style data ([1dd3bbc](https://github.com/TropixInc/w3block-ui-sdk/commit/1dd3bbc98cc40e40b30d2d8fcfd56a355fef84c1))
* grid and carousel ([07ad820](https://github.com/TropixInc/w3block-ui-sdk/commit/07ad820915e65240a3348cd2cb0fc293390e78ba))
* pr adjustments ([ab5d764](https://github.com/TropixInc/w3block-ui-sdk/commit/ab5d764d0636b2cadfc906c9a8846b9c2f50cf66))
* remove map ([ec64227](https://github.com/TropixInc/w3block-ui-sdk/commit/ec64227409f85077e5fa31d9f1cf5ec872172df8))
* remove old array of social items ([48f7898](https://github.com/TropixInc/w3block-ui-sdk/commit/48f7898b9821d970261565c6a6ac06847e7a4205))

### [0.1.1-alpha.143](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.142...v0.1.1-alpha.143) (2023-02-03)

### [0.1.1-alpha.142](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.141...v0.1.1-alpha.142) (2023-02-01)


### Bug Fixes

* **passAdjusts:** adjusts on use-benefit page ([#134](https://github.com/TropixInc/w3block-ui-sdk/issues/134)) ([0582bdd](https://github.com/TropixInc/w3block-ui-sdk/commit/0582bddf0365a3d230ce7e9e6ac5d0f9746005ef))

### [0.1.1-alpha.141](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.140...v0.1.1-alpha.141) (2023-01-31)


### Bug Fixes

* **passAdjusts:** many adjusts on pass ([#132](https://github.com/TropixInc/w3block-ui-sdk/issues/132)) ([9b0039a](https://github.com/TropixInc/w3block-ui-sdk/commit/9b0039af991bb710bdeed3d9685345c41be5c089))

### [0.1.1-alpha.140](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.139...v0.1.1-alpha.140) (2023-01-18)


### Bug Fixes

* **signIn:** ajust on validation ([#131](https://github.com/TropixInc/w3block-ui-sdk/issues/131)) ([f288ace](https://github.com/TropixInc/w3block-ui-sdk/commit/f288ace323ebd84349a7791c2b0921323b189077))

### [0.1.1-alpha.139](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.138...v0.1.1-alpha.139) (2023-01-18)


### Bug Fixes

* **signIn:** fix on signIn error message ([#130](https://github.com/TropixInc/w3block-ui-sdk/issues/130)) ([99b701b](https://github.com/TropixInc/w3block-ui-sdk/commit/99b701bb9b465ef251b46655bef738d8205bf7c9))

### [0.1.1-alpha.138](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.137...v0.1.1-alpha.138) (2023-01-12)

### [0.1.1-alpha.137](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.136...v0.1.1-alpha.137) (2023-01-12)


### Features

* add base page styles ([b9353fe](https://github.com/TropixInc/w3block-ui-sdk/commit/b9353fe0fa9086bcb5545c6862c10bc73e4ed2da))
* add listener and page path for changing the theme ([46ce751](https://github.com/TropixInc/w3block-ui-sdk/commit/46ce751f559c268309538b7cc4ce3cb197905e14))
* **footer:** basic design ([0d6cae5](https://github.com/TropixInc/w3block-ui-sdk/commit/0d6cae5756b3f05584d1b4700825425e7ee40c8a))
* **footer:** storefront footer ([ffea0fa](https://github.com/TropixInc/w3block-ui-sdk/commit/ffea0fa2b392f61fb94ee4098aadb391af3acb7a))
* **menu:** finishes categories menu ([b1d6565](https://github.com/TropixInc/w3block-ui-sdk/commit/b1d6565a78ba8daa28784630a75779832cd7db5d))
* **menu:** menu structure ([74e2adf](https://github.com/TropixInc/w3block-ui-sdk/commit/74e2adfc3870258650bdd8472c5fcec0eea42404))
* **pe-143:** add new arrow icon ([0f00e8f](https://github.com/TropixInc/w3block-ui-sdk/commit/0f00e8fc6194c1e8ac2d93a65d5085bacecdc14b))
* **pe-143:** create 'all categories' dropdown menu ([44274df](https://github.com/TropixInc/w3block-ui-sdk/commit/44274df41e73894c2a6afa0ba1f5abcd46b64cb7))
* **pe-143:** remove sample components ([35f7e30](https://github.com/TropixInc/w3block-ui-sdk/commit/35f7e30520f754253bc09c93196d234fb34fbb51))
* **pe-143:** update menu component ([602b199](https://github.com/TropixInc/w3block-ui-sdk/commit/602b199c69c224e924f47321ac8a15b716792281))
* **pe-165:** add footer icons ([f0239de](https://github.com/TropixInc/w3block-ui-sdk/commit/f0239def69b498f0dedf60dc46826d20fb41fc7a))
* **pe-165:** add sample template data ([8dcbc2d](https://github.com/TropixInc/w3block-ui-sdk/commit/8dcbc2d62715d7f0ff4dda159a943fef1c6a554c))
* **pe-165:** create footer component ([868b99f](https://github.com/TropixInc/w3block-ui-sdk/commit/868b99f9d8672f7fcfc4f08a0ca377b770a1b0d1))
* **pe-165:** remove sample components from header ([a6160a6](https://github.com/TropixInc/w3block-ui-sdk/commit/a6160a67e206dce820937810d2bb1d16cb8b0eef))
* **pe-165:** update footer types ([08b9912](https://github.com/TropixInc/w3block-ui-sdk/commit/08b9912cc24b6956eb0a583cb45d84366e6c950f))
* **pe142:** remove console.log and 'any' type ([508c3ad](https://github.com/TropixInc/w3block-ui-sdk/commit/508c3ad5d904ce299f1175cfc5d0cd74f56a2417))
* **tk-1056:** created discord integration page for connect ([#116](https://github.com/TropixInc/w3block-ui-sdk/issues/116)) ([60c2b29](https://github.com/TropixInc/w3block-ui-sdk/commit/60c2b2901dcfb04a2bf9a4664c637d8ec7f65857))
* wrap components with translatable feature ([7a206bb](https://github.com/TropixInc/w3block-ui-sdk/commit/7a206bb229b0fd81502752763d540326db812019))


### Bug Fixes

* add line clamp on card text ([d9eb7a2](https://github.com/TropixInc/w3block-ui-sdk/commit/d9eb7a2a658265be12a34fba4d2d33f949e52858))
* add menu types to template type ([893757e](https://github.com/TropixInc/w3block-ui-sdk/commit/893757e3d280ebfcfd1fc46291c789fff0ae0493))
* add translation ([564a3d9](https://github.com/TropixInc/w3block-ui-sdk/commit/564a3d999ddc8e529d7c59f57c43b549095ad5ac))
* dropdown menu closed by default ([e43a7e6](https://github.com/TropixInc/w3block-ui-sdk/commit/e43a7e67d8287ce56e08fc9526f66ec13e7982af))
* import order ([76aa4c8](https://github.com/TropixInc/w3block-ui-sdk/commit/76aa4c83363703280f4f3c257f5bef219b9de7be))
* import orders ([8e8aaa2](https://github.com/TropixInc/w3block-ui-sdk/commit/8e8aaa29e42b7bb127528e6304af48a6f11a3581))
* **pe-143:** revert tailwind config change ([c039e8f](https://github.com/TropixInc/w3block-ui-sdk/commit/c039e8f78b2ab413796c3c839104dad8a30d9a36))
* **pe-165:** revert package json script ([10c2645](https://github.com/TropixInc/w3block-ui-sdk/commit/10c26453057308e2beafc981dffe443b1d44583e))
* **pe-165:** revert tailwind config change ([6805e78](https://github.com/TropixInc/w3block-ui-sdk/commit/6805e788194dbd15fdd5b5a900f01d84c3d8e7c1))
* **pe-165:** solve type conflict ([1301da9](https://github.com/TropixInc/w3block-ui-sdk/commit/1301da955a453227754de98d5018fa96e7bb35ad))
* pr adjustments ([2929701](https://github.com/TropixInc/w3block-ui-sdk/commit/29297019266134470cdf16bd03f1cf1f4e95f134))
* use link for categories ([c2af4de](https://github.com/TropixInc/w3block-ui-sdk/commit/c2af4de89d4f137cdd44269484342c9886f71553))

### [0.1.1-alpha.136](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.134...v0.1.1-alpha.136) (2023-01-11)


### Features

* create cookies component ([9bab9b3](https://github.com/TropixInc/w3block-ui-sdk/commit/9bab9b3cfe65c1d8ae66b975f658564b3d9e155c))
* create storefront local previewer ([336b34f](https://github.com/TropixInc/w3block-ui-sdk/commit/336b34f36166810032769f6008991cc162443cff))
* **np-104:** code review corrections ([7a0c32e](https://github.com/TropixInc/w3block-ui-sdk/commit/7a0c32ed71d9a3396cd777042ef259363fa9609c))
* **np-104:** Integration in use-benefit page ([6eb842e](https://github.com/TropixInc/w3block-ui-sdk/commit/6eb842e4fe5fac9cb1f2dcbf18709640efa7769b))
* **pe-167:** add sample banner data ([ec887a8](https://github.com/TropixInc/w3block-ui-sdk/commit/ec887a8cfe4dd0cfa051a1dcc8458d93a97ad8ee))
* **pe-167:** add swiper package ([bca15b5](https://github.com/TropixInc/w3block-ui-sdk/commit/bca15b536f77ab96249f8d7c86aee20285352894))
* **pe-167:** add url type (external or internal) ([a49023b](https://github.com/TropixInc/w3block-ui-sdk/commit/a49023b9f9b5126fb50834609a3d2ff4caf645d9))
* **pe-167:** create banner component ([e50258c](https://github.com/TropixInc/w3block-ui-sdk/commit/e50258c17ed00ce2f0595239f491496abf47e463))
* **pe-167:** remove margin  for preview ([7fb4301](https://github.com/TropixInc/w3block-ui-sdk/commit/7fb430162b5261561e23fb37a4de90b4cb884b3a))
* **pe-167:** remove sample categories component ([ca9900a](https://github.com/TropixInc/w3block-ui-sdk/commit/ca9900a950ed9a038cc06b98956f56231efce71c))
* **pe-170:** add products sample data ([725b3aa](https://github.com/TropixInc/w3block-ui-sdk/commit/725b3aa2cc043d9dae948086098d05277642f58e))
* **pe-170:** create products list component ([2c9abe8](https://github.com/TropixInc/w3block-ui-sdk/commit/2c9abe883ba491b74aa25a79538bd915d93fdd2f))
* **pe-170:** create products types ([5df0363](https://github.com/TropixInc/w3block-ui-sdk/commit/5df036389d5b1d3868b5f27e4bc26416a03c8f89))


### Bug Fixes

* add dynamic year on copyright text ([7f195ac](https://github.com/TropixInc/w3block-ui-sdk/commit/7f195acc26cebbc06b7797a44b6d3744c6d561d1))
* add translation for Cookies component ([535577b](https://github.com/TropixInc/w3block-ui-sdk/commit/535577b5d20dd4774671d79e12344f822f7013bc))
* **np-102 & np-117:** adjusted pass card ([#123](https://github.com/TropixInc/w3block-ui-sdk/issues/123)) ([cbf5eaa](https://github.com/TropixInc/w3block-ui-sdk/commit/cbf5eaafa075f27211e00ca728ecb6807b036596))
* **np-116:** integration in success validation page  ([6ef0241](https://github.com/TropixInc/w3block-ui-sdk/commit/6ef0241b4716c92cbc0af2280baa3bfee59a03d5))
* **np-119 & np-124:** adjusts on menu ([#124](https://github.com/TropixInc/w3block-ui-sdk/issues/124)) ([bb26e42](https://github.com/TropixInc/w3block-ui-sdk/commit/bb26e42c77c1f88c79a4c86424fcdea8b1c1cd0b))
* **np-92:** menu item onnly admin ([#117](https://github.com/TropixInc/w3block-ui-sdk/issues/117)) ([4a87578](https://github.com/TropixInc/w3block-ui-sdk/commit/4a87578a35ea0246aaef50081906fe1c050e0924))
* **np-99:** order menu and item only admin ([#118](https://github.com/TropixInc/w3block-ui-sdk/issues/118)) ([e531672](https://github.com/TropixInc/w3block-ui-sdk/commit/e5316720445828435735ddba0c0a7231fe2789da))
* **pe-167:** change max width to container class ([655ae36](https://github.com/TropixInc/w3block-ui-sdk/commit/655ae360947df628003acbd4c2a5300293cad84a))
* **pe-167:** menu half visible on mobile screen ([8889d88](https://github.com/TropixInc/w3block-ui-sdk/commit/8889d883e155483a9bd39ccb677daec45b6087be))
* **pe-167:** remove preview ([3609e91](https://github.com/TropixInc/w3block-ui-sdk/commit/3609e917b68b62ec9588faae9f6639bb162ae9b8))
* **pe-167:** undo header class change ([5122bbc](https://github.com/TropixInc/w3block-ui-sdk/commit/5122bbcff51f4805e4c80159b2a40bb0649c5a4f))

### [0.1.1-alpha.134](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.133...v0.1.1-alpha.134) (2022-12-21)

### [0.1.1-alpha.133](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.131...v0.1.1-alpha.133) (2022-12-21)

### [0.1.1-alpha.132](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.131...v0.1.1-alpha.132) (2022-12-21)

### [0.1.1-alpha.131](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.130...v0.1.1-alpha.131) (2022-12-20)

### [0.1.1-alpha.130](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.129...v0.1.1-alpha.130) (2022-12-20)

### [0.1.1-alpha.129](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.128...v0.1.1-alpha.129) (2022-12-19)

### [0.1.1-alpha.128](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.127...v0.1.1-alpha.128) (2022-12-19)

### [0.1.1-alpha.127](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.126...v0.1.1-alpha.127) (2022-12-19)

### [0.1.1-alpha.126](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.125...v0.1.1-alpha.126) (2022-12-19)

### [0.1.1-alpha.125](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.124...v0.1.1-alpha.125) (2022-12-16)

### [0.1.1-alpha.124](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.123...v0.1.1-alpha.124) (2022-12-15)


### Features

* **np-43:** adjust validation pass flux ([afe3300](https://github.com/TropixInc/w3block-ui-sdk/commit/afe33009eab8396d1919b82c8f689c01f4b079f1))
* **np-43:** removing yarn lock ([f2e3a04](https://github.com/TropixInc/w3block-ui-sdk/commit/f2e3a04598ededeb22f70e2b7aa5bf4a1746745c))

### [0.1.1-alpha.123](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.122...v0.1.1-alpha.123) (2022-12-15)

### [0.1.1-alpha.122](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.121...v0.1.1-alpha.122) (2022-12-14)

### [0.1.1-alpha.121](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.120...v0.1.1-alpha.121) (2022-12-14)

### [0.1.1-alpha.120](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.119...v0.1.1-alpha.120) (2022-12-13)


### Features

* **np-142:** add brand text to header pixway ([23e3ec5](https://github.com/TropixInc/w3block-ui-sdk/commit/23e3ec56d47423d2c810ec73db2c42b8de4eedc0))
* **pe-142:** create storefront header ([54b4c38](https://github.com/TropixInc/w3block-ui-sdk/commit/54b4c382f70a1e5508ea2dfe99787d91915ace48))
* **pe-142:** create storefront preview component ([c3dc5c0](https://github.com/TropixInc/w3block-ui-sdk/commit/c3dc5c08d505e21d408fa3bbab8ebe35bd9e3e6f))
* **pe-142:** create storefront theme interfaces ([c472b7b](https://github.com/TropixInc/w3block-ui-sdk/commit/c472b7b6604691cb4eafd71e4cd7a3fff3c5de1b))
* **pe-142:** create theme context ([10f2f75](https://github.com/TropixInc/w3block-ui-sdk/commit/10f2f756cb51ca2d3d1042e1716b622a15f89aff))
* **pe142:** add new sample types ([7ed5490](https://github.com/TropixInc/w3block-ui-sdk/commit/7ed549043dc56987e8d54fd41649f8c0fa671351))
* **pe142:** display brandText if logo is absent ([79a46d6](https://github.com/TropixInc/w3block-ui-sdk/commit/79a46d68320b2829849eb5162d574cd89adb2be2))
* **pe142:** remove console.log and 'any' type ([94c9666](https://github.com/TropixInc/w3block-ui-sdk/commit/94c966673d7462269498ac6a1e30e5fdca6b8262))

### [0.1.1-alpha.119](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.118...v0.1.1-alpha.119) (2022-12-12)


### Bug Fixes

* **tk-929:** adjusted pagination to not accept 0 ([#107](https://github.com/TropixInc/w3block-ui-sdk/issues/107)) ([d99b305](https://github.com/TropixInc/w3block-ui-sdk/commit/d99b305e1982d728fd7ff2ede22ddd032a52ce71))

### [0.1.1-alpha.118](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.117...v0.1.1-alpha.118) (2022-12-12)


### Bug Fixes

* **tk-932:** adjusted countdown on email verify ([#105](https://github.com/TropixInc/w3block-ui-sdk/issues/105)) ([466a186](https://github.com/TropixInc/w3block-ui-sdk/commit/466a186c6c587c60dda9cbfdc33c081d1cc5e64a))

### [0.1.1-alpha.117](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.116...v0.1.1-alpha.117) (2022-12-09)

### [0.1.1-alpha.116](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.115...v0.1.1-alpha.116) (2022-12-07)

### [0.1.1-alpha.115](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.114...v0.1.1-alpha.115) (2022-12-06)


### Bug Fixes

* **tk-1005:** added password confirmation check on signUp ([#104](https://github.com/TropixInc/w3block-ui-sdk/issues/104)) ([48d8bee](https://github.com/TropixInc/w3block-ui-sdk/commit/48d8bee556d64059a29a7dc2168a7938b8c6ae8f))

### [0.1.1-alpha.114](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.113...v0.1.1-alpha.114) (2022-12-02)


### Features

* **adjustsStoryChain:** created token commerce page ([#98](https://github.com/TropixInc/w3block-ui-sdk/issues/98)) ([941adef](https://github.com/TropixInc/w3block-ui-sdk/commit/941adefcf0a873881ede2c91f063b47b7afa4401))


### Bug Fixes

* **tk-901 & pe-146:** adjusted verify-signup and metamask buttons ([#101](https://github.com/TropixInc/w3block-ui-sdk/issues/101)) ([6dbb763](https://github.com/TropixInc/w3block-ui-sdk/commit/6dbb763a812644177aa7b605d3fec6dd9dc04e65))

### [0.1.1-alpha.113](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.112...v0.1.1-alpha.113) (2022-12-01)

### [0.1.1-alpha.112](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.111...v0.1.1-alpha.112) (2022-11-30)


### Features

* **np-42:** flow use pass ([1c9f2e7](https://github.com/TropixInc/w3block-ui-sdk/commit/1c9f2e74b5179f82eddf2dcd6c7bcca6da565048))
* **np-42:** integration pass ([1ff2679](https://github.com/TropixInc/w3block-ui-sdk/commit/1ff26796ae2284cd9d71a2b54251e3cbf30530a3))

### [0.1.1-alpha.111](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.110...v0.1.1-alpha.111) (2022-11-29)

### [0.1.1-alpha.110](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.109...v0.1.1-alpha.110) (2022-11-29)

### [0.1.1-alpha.109](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.108...v0.1.1-alpha.109) (2022-11-29)

### [0.1.1-alpha.108](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.107...v0.1.1-alpha.108) (2022-11-29)

### [0.1.1-alpha.107](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.106...v0.1.1-alpha.107) (2022-11-29)

### [0.1.1-alpha.106](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.105...v0.1.1-alpha.106) (2022-11-28)

### [0.1.1-alpha.105](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.104...v0.1.1-alpha.105) (2022-11-28)

### [0.1.1-alpha.104](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.103...v0.1.1-alpha.104) (2022-11-25)


### Features

* **np-12:** create internal multiple pass page ([1cf1a69](https://github.com/TropixInc/w3block-ui-sdk/commit/1cf1a6929d39f658555c5135dbcbf772b09ec937))
* **np-12:** Create pagination for table ([7c4d7c1](https://github.com/TropixInc/w3block-ui-sdk/commit/7c4d7c180f01ac7a04b3e8df4c54609fd64f3e48))
* **np-12:** Finished first internal pass page ([68a4927](https://github.com/TropixInc/w3block-ui-sdk/commit/68a4927d71bb94491d54ab0ca795f05d976d45a7))
* **np-12:** initial create of second page ([f90b7ad](https://github.com/TropixInc/w3block-ui-sdk/commit/f90b7ad9fff6867b84dd8005c3104a6241310f12))
* **np-12:** re-install node_modules ([90d0b47](https://github.com/TropixInc/w3block-ui-sdk/commit/90d0b474f1e71fb2ebe9340bab194454bb779930))
* **np-13:** Create generic table ([391401c](https://github.com/TropixInc/w3block-ui-sdk/commit/391401cfec8c6400ef1768653a3469b177cbdd1c))

### [0.1.1-alpha.103](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.102...v0.1.1-alpha.103) (2022-11-25)

### [0.1.1-alpha.102](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.101...v0.1.1-alpha.102) (2022-11-24)

### [0.1.1-alpha.101](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.100...v0.1.1-alpha.101) (2022-11-24)

### [0.1.1-alpha.100](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.99...v0.1.1-alpha.100) (2022-11-24)

### [0.1.1-alpha.99](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.98...v0.1.1-alpha.99) (2022-11-23)

### [0.1.1-alpha.98](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.97...v0.1.1-alpha.98) (2022-11-23)

### [0.1.1-alpha.97](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.96...v0.1.1-alpha.97) (2022-11-23)

### [0.1.1-alpha.96](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.95...v0.1.1-alpha.96) (2022-11-23)

### [0.1.1-alpha.95](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.94...v0.1.1-alpha.95) (2022-11-23)

### [0.1.1-alpha.94](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.93...v0.1.1-alpha.94) (2022-11-23)

### [0.1.1-alpha.93](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.92...v0.1.1-alpha.93) (2022-11-22)

### [0.1.1-alpha.92](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.91...v0.1.1-alpha.92) (2022-11-22)

### [0.1.1-alpha.91](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.90...v0.1.1-alpha.91) (2022-11-22)

### [0.1.1-alpha.90](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.89...v0.1.1-alpha.90) (2022-11-22)

### [0.1.1-alpha.89](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.88...v0.1.1-alpha.89) (2022-11-22)

### [0.1.1-alpha.88](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.87...v0.1.1-alpha.88) (2022-11-21)

### [0.1.1-alpha.87](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.86...v0.1.1-alpha.87) (2022-11-19)


### Bug Fixes

* **tk-889:** email adjusts ([c8f820d](https://github.com/TropixInc/w3block-ui-sdk/commit/c8f820db7b2633dcec1d0189820ed3cb59e88eb2))
* **tk-901:** various adjusts to contemplate singUp on connect ([#96](https://github.com/TropixInc/w3block-ui-sdk/issues/96)) ([ed0a63e](https://github.com/TropixInc/w3block-ui-sdk/commit/ed0a63eecf024904bad44d15d71d70bb8752e42f))

### [0.1.1-alpha.86](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.85...v0.1.1-alpha.86) (2022-11-19)

### [0.1.1-alpha.85](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.84...v0.1.1-alpha.85) (2022-11-19)

### [0.1.1-alpha.84](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.83...v0.1.1-alpha.84) (2022-11-11)


### Bug Fixes

* **tk-918:** adjusts on footer ([#93](https://github.com/TropixInc/w3block-ui-sdk/issues/93)) ([252f599](https://github.com/TropixInc/w3block-ui-sdk/commit/252f59935cf513463a92d9379b11229e166434d0))

### [0.1.1-alpha.83](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.82...v0.1.1-alpha.83) (2022-11-11)


### Bug Fixes

* **tk918:** adjusts for footer ([1463880](https://github.com/TropixInc/w3block-ui-sdk/commit/14638803e43ea60f9d887e8a927fdbb324d0ef1a))

### [0.1.1-alpha.82](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.81...v0.1.1-alpha.82) (2022-11-11)

### [0.1.1-alpha.81](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.80...v0.1.1-alpha.81) (2022-11-10)


### Bug Fixes

* **tk-931:** adjusts on translate ([#91](https://github.com/TropixInc/w3block-ui-sdk/issues/91)) ([5cb1f49](https://github.com/TropixInc/w3block-ui-sdk/commit/5cb1f49aa622659670c490e759262de26bd0747a))

### [0.1.1-alpha.80](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.79...v0.1.1-alpha.80) (2022-11-08)

### [0.1.1-alpha.79](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.78...v0.1.1-alpha.79) (2022-11-08)


### Bug Fixes

* **tk-917:** adjusts on poll box and text  ([#90](https://github.com/TropixInc/w3block-ui-sdk/issues/90)) ([8601627](https://github.com/TropixInc/w3block-ui-sdk/commit/86016276cf2d85fb30fdc1e7cc5443e8af28a0db))

### [0.1.1-alpha.78](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.77...v0.1.1-alpha.78) (2022-11-08)


### Bug Fixes

* **adjusts-RIW:** corrections on translates and word-break ([ac8be28](https://github.com/TropixInc/w3block-ui-sdk/commit/ac8be287295a73ceb12f37f1007456028926d2c9))

### [0.1.1-alpha.77](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.76...v0.1.1-alpha.77) (2022-11-08)

### [0.1.1-alpha.76](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.75...v0.1.1-alpha.76) (2022-11-08)

### [0.1.1-alpha.75](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.74...v0.1.1-alpha.75) (2022-11-07)

### [0.1.1-alpha.74](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.73...v0.1.1-alpha.74) (2022-11-07)

### [0.1.1-alpha.73](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.72...v0.1.1-alpha.73) (2022-11-07)

### [0.1.1-alpha.72](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.71...v0.1.1-alpha.72) (2022-11-07)


### Bug Fixes

* **tk-880:** adjusts on footer ([#88](https://github.com/TropixInc/w3block-ui-sdk/issues/88)) ([bb5fd83](https://github.com/TropixInc/w3block-ui-sdk/commit/bb5fd833df0d493c37beb94d9588ef215ab482d2))

### [0.1.1-alpha.71](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.70...v0.1.1-alpha.71) (2022-11-07)


### Bug Fixes

* **adjusts-RIW:** adjusted powered By and some translates ([#87](https://github.com/TropixInc/w3block-ui-sdk/issues/87)) ([b7ae9e9](https://github.com/TropixInc/w3block-ui-sdk/commit/b7ae9e90ac9efd4d875d5ed0329d517baa4a73c2))

### [0.1.1-alpha.70](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.69...v0.1.1-alpha.70) (2022-11-07)

### [0.1.1-alpha.69](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.68...v0.1.1-alpha.69) (2022-11-07)

### [0.1.1-alpha.68](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.67...v0.1.1-alpha.68) (2022-11-05)

### [0.1.1-alpha.67](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.66...v0.1.1-alpha.67) (2022-11-04)


### Bug Fixes

* **adjusts-RIW:** adjusts for RIW ([1c49ff0](https://github.com/TropixInc/w3block-ui-sdk/commit/1c49ff0499f37b066bddc0d242df45976ab6ed24))

### [0.1.1-alpha.66](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.65...v0.1.1-alpha.66) (2022-11-04)


### Features

* **PC-171:** add links in terms of privacy in signup flow ([5a325ed](https://github.com/TropixInc/w3block-ui-sdk/commit/5a325ed0025cc5bcd55fd7363045a0097864d10b))

### [0.1.1-alpha.65](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.64...v0.1.1-alpha.65) (2022-11-03)

### [0.1.1-alpha.64](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.63...v0.1.1-alpha.64) (2022-11-03)

### [0.1.1-alpha.63](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.62...v0.1.1-alpha.63) (2022-11-01)

### [0.1.1-alpha.62](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.60...v0.1.1-alpha.62) (2022-11-01)

### [0.1.1-alpha.61](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.60...v0.1.1-alpha.61) (2022-11-01)

### [0.1.1-alpha.60](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.59...v0.1.1-alpha.60) (2022-11-01)

### [0.1.1-alpha.59](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.58...v0.1.1-alpha.59) (2022-10-31)

### [0.1.1-alpha.57](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.56...v0.1.1-alpha.57) (2022-10-28)

### [0.1.1-alpha.58](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.57...v0.1.1-alpha.58) (2022-10-28)


### Bug Fixes

* **signUp:** adjusted signUp ([#82](https://github.com/TropixInc/w3block-ui-sdk/issues/82)) ([71e9ccd](https://github.com/TropixInc/w3block-ui-sdk/commit/71e9ccd19630eca9c2bf6342923eb76ee1a68d00))

### [0.1.1-alpha.57](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.56...v0.1.1-alpha.57) (2022-10-28)

### [0.1.1-alpha.56](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.55...v0.1.1-alpha.56) (2022-10-27)

### [0.1.1-alpha.55](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.54...v0.1.1-alpha.55) (2022-10-26)

### [0.1.1-alpha.54](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.53...v0.1.1-alpha.54) (2022-10-26)


### Bug Fixes

* **PC-153:** adjust on lateral menu ([#77](https://github.com/TropixInc/w3block-ui-sdk/issues/77)) ([dae6284](https://github.com/TropixInc/w3block-ui-sdk/commit/dae6284665cb8b532e5fccb86eaf5356c83d8caa))

### [0.1.1-alpha.53](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.52...v0.1.1-alpha.53) (2022-10-19)


### Features

* **np-11:** pass tags and bottons ([#58](https://github.com/TropixInc/w3block-ui-sdk/issues/58)) ([0321fff](https://github.com/TropixInc/w3block-ui-sdk/commit/0321fffa6ae79a4f21b5e1256cbf0cb3f6202645))


### Bug Fixes

* **pc-142:** removed mock on extract ([#73](https://github.com/TropixInc/w3block-ui-sdk/issues/73)) ([39d5cda](https://github.com/TropixInc/w3block-ui-sdk/commit/39d5cda425ca31702843fd29abfd628fa3c5d400))
* **pc-145, pc-147:** adjusted input on profile and header menu ([#72](https://github.com/TropixInc/w3block-ui-sdk/issues/72)) ([62acdd2](https://github.com/TropixInc/w3block-ui-sdk/commit/62acdd219620a8a17e7a2c4a733abce9cdc8ae7b))

### [0.1.1-alpha.52](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.51...v0.1.1-alpha.52) (2022-10-17)


### Features

* **np-14:** pass client page ([#60](https://github.com/TropixInc/w3block-ui-sdk/issues/60)) ([129b4f7](https://github.com/TropixInc/w3block-ui-sdk/commit/129b4f7e60316c297bcc7dc00378f8860ba68b37))

### [0.1.1-alpha.51](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.50...v0.1.1-alpha.51) (2022-10-14)

### [0.1.1-alpha.50](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.48...v0.1.1-alpha.50) (2022-10-14)


### Bug Fixes

* **PC-139, PC-144:** adjusted balance ([#64](https://github.com/TropixInc/w3block-ui-sdk/issues/64)) ([dc55569](https://github.com/TropixInc/w3block-ui-sdk/commit/dc555699eb5037dac4f0ca8bb07aecbb22e385ba))
* **pc-143:** adjusts on elements ([#66](https://github.com/TropixInc/w3block-ui-sdk/issues/66)) ([b62a1b2](https://github.com/TropixInc/w3block-ui-sdk/commit/b62a1b2cbf847e42e803f4ff9bb3769d286eefc9))

### [0.1.1-alpha.49](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.48...v0.1.1-alpha.49) (2022-10-14)


### Bug Fixes

* **PC-139, PC-144:** adjusted balance ([#64](https://github.com/TropixInc/w3block-ui-sdk/issues/64)) ([dc55569](https://github.com/TropixInc/w3block-ui-sdk/commit/dc555699eb5037dac4f0ca8bb07aecbb22e385ba))
* **pc-143:** adjusts on elements ([#66](https://github.com/TropixInc/w3block-ui-sdk/issues/66)) ([b62a1b2](https://github.com/TropixInc/w3block-ui-sdk/commit/b62a1b2cbf847e42e803f4ff9bb3769d286eefc9))

### [0.1.1-alpha.48](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.47...v0.1.1-alpha.48) (2022-10-13)

### [0.1.1-alpha.47](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.46...v0.1.1-alpha.47) (2022-10-13)


### Features

* **np-7:** pass token page ([#54](https://github.com/TropixInc/w3block-ui-sdk/issues/54)) ([598ed5e](https://github.com/TropixInc/w3block-ui-sdk/commit/598ed5e01e403f08511ef8e5b0c9e21131e82d55))

### [0.1.1-alpha.46](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.45...v0.1.1-alpha.46) (2022-10-06)

### [0.1.1-alpha.45](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.44...v0.1.1-alpha.45) (2022-09-30)


### Features

* **pc-104:** created PoweredBy component ([#51](https://github.com/TropixInc/w3block-ui-sdk/issues/51)) ([d537895](https://github.com/TropixInc/w3block-ui-sdk/commit/d537895a80caefe36591ac93318759770f758bdd))

### [0.1.1-alpha.44](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.43...v0.1.1-alpha.44) (2022-09-29)

### [0.1.1-alpha.43](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.42...v0.1.1-alpha.43) (2022-09-29)


### Bug Fixes

* **pe-97:** adjusted margin ([#46](https://github.com/TropixInc/w3block-ui-sdk/issues/46)) ([459e5dd](https://github.com/TropixInc/w3block-ui-sdk/commit/459e5dd20c5f307c1b64e2090853dc77208dd49e))

### [0.1.1-alpha.42](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.41...v0.1.1-alpha.42) (2022-09-28)


### Features

* **pe-98:** adjusted certificate to new method ([#43](https://github.com/TropixInc/w3block-ui-sdk/issues/43)) ([7538389](https://github.com/TropixInc/w3block-ui-sdk/commit/7538389c0041c25688dd42e6bd5eb6e8f90bc397))

### [0.1.1-alpha.41](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.40...v0.1.1-alpha.41) (2022-09-28)


### Features

* **pe-71:** token details page ([#15](https://github.com/TropixInc/w3block-ui-sdk/issues/15)) ([03876f6](https://github.com/TropixInc/w3block-ui-sdk/commit/03876f6792250b154a85088af6c4b508c0156ef9))

### [0.1.1-alpha.40](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.39...v0.1.1-alpha.40) (2022-09-27)


### Features

* **pe-64:** modal resend email ([#24](https://github.com/TropixInc/w3block-ui-sdk/issues/24)) ([7cc56d7](https://github.com/TropixInc/w3block-ui-sdk/commit/7cc56d732d7553babcfddc76a7966abf036208d5))

### [0.1.1-alpha.39](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.38...v0.1.1-alpha.39) (2022-09-26)

### [0.1.1-alpha.38](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.37...v0.1.1-alpha.38) (2022-09-26)

### [0.1.1-alpha.37](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.36...v0.1.1-alpha.37) (2022-09-23)


### Features

* **Tk 603:** adapt sdk to use in post sign up flow in key ([#40](https://github.com/TropixInc/pixway-ui-sdk/issues/40)) ([f7a6acc](https://github.com/TropixInc/pixway-ui-sdk/commit/f7a6acc68a527a660cbdf3813616e9d4ae2ba5b3))

### [0.1.1-alpha.36](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.35...v0.1.1-alpha.36) (2022-09-22)

### [0.1.1-alpha.35](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.34...v0.1.1-alpha.35) (2022-09-22)


### Bug Fixes

* **pe-92:** fix redirections when users signs out ([#39](https://github.com/TropixInc/pixway-ui-sdk/issues/39)) ([0065257](https://github.com/TropixInc/pixway-ui-sdk/commit/00652574d33f04014355925ad22a41a76bfb3317))

### [0.1.1-alpha.34](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.33...v0.1.1-alpha.34) (2022-09-22)


### Features

* **pe-54:** wallet page ([#36](https://github.com/TropixInc/w3block-ui-sdk/issues/36)) ([daf4788](https://github.com/TropixInc/w3block-ui-sdk/commit/daf47883a1273ae751bc53c3d38376aea807895a))

### [0.1.1-alpha.33](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.32...v0.1.1-alpha.33) (2022-09-21)

### [0.1.1-alpha.32](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.31...v0.1.1-alpha.32) (2022-09-21)

### [0.1.1-alpha.31](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.30...v0.1.1-alpha.31) (2022-09-21)

### [0.1.1-alpha.30](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.29...v0.1.1-alpha.30) (2022-09-19)

### [0.1.1-alpha.29](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.28...v0.1.1-alpha.29) (2022-09-16)

### [0.1.1-alpha.28](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.27...v0.1.1-alpha.28) (2022-09-16)


### Features

* **pe-82:** integrated wallet informations on header and menu ([#30](https://github.com/TropixInc/w3block-ui-sdk/issues/30)) ([6d5ed53](https://github.com/TropixInc/w3block-ui-sdk/commit/6d5ed53aaf67a12b363cd9dec2cb58dedce33e1b))

### [0.1.1-alpha.27](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.26...v0.1.1-alpha.27) (2022-09-16)

### [0.1.1-alpha.26](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.25...v0.1.1-alpha.26) (2022-09-16)

### [0.1.1-alpha.25](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.24...v0.1.1-alpha.25) (2022-09-15)

### [0.1.1-alpha.24](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.23...v0.1.1-alpha.24) (2022-09-15)


### Features

* **pe-31:** Add FAQ Component ([#20](https://github.com/TropixInc/w3block-ui-sdk/issues/20)) ([9882172](https://github.com/TropixInc/w3block-ui-sdk/commit/9882172738e31704a61cc51bde4eed743423092a))

### [0.1.1-alpha.23](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.22...v0.1.1-alpha.23) (2022-09-15)


### Features

* **pe-70:** added certificate modal ([#25](https://github.com/TropixInc/w3block-ui-sdk/issues/25)) ([3cf2ecf](https://github.com/TropixInc/w3block-ui-sdk/commit/3cf2ecf838ea286e952cc2971731e2b5f6598a19))

### [0.1.1-alpha.22](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.21...v0.1.1-alpha.22) (2022-09-13)

### [0.1.1-alpha.21](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.20...v0.1.1-alpha.21) (2022-09-13)

### Features

- **pe-52:** create tokens list page ([#21](https://github.com/TropixInc/pixway-ui-sdk/issues/21)) ([7ed26ff](https://github.com/TropixInc/pixway-ui-sdk/commit/7ed26ffa782739a5aac048a9849ef3a4eaf49043))

### [0.1.1-alpha.20](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.19...v0.1.1-alpha.20) (2022-09-13)

### [0.1.1-alpha.19](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.18...v0.1.1-alpha.19) (2022-09-13)

### Features

- **pe-83:** create footer component ([#27](https://github.com/TropixInc/pixway-ui-sdk/issues/27)) ([0c2abbe](https://github.com/TropixInc/pixway-ui-sdk/commit/0c2abbe439b79310517dd90007f7c5262adb204f))

### [0.1.1-alpha.18](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.17...v0.1.1-alpha.18) (2022-09-12)

### Features

- **pe-52:** create tokens list page ([#21](https://github.com/TropixInc/pixway-ui-sdk/issues/21)) ([7ed26ff](https://github.com/TropixInc/pixway-ui-sdk/commit/7ed26ffa782739a5aac048a9849ef3a4eaf49043))

### [0.1.1-alpha.20](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.19...v0.1.1-alpha.20) (2022-09-13)

### [0.1.1-alpha.19](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.18...v0.1.1-alpha.19) (2022-09-13)

### Features

- **pe-83:** create footer component ([#27](https://github.com/TropixInc/pixway-ui-sdk/issues/27)) ([0c2abbe](https://github.com/TropixInc/pixway-ui-sdk/commit/0c2abbe439b79310517dd90007f7c5262adb204f))

### [0.1.1-alpha.18](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.17...v0.1.1-alpha.18) (2022-09-12)

### Features

- **pe-34:** Create sign up pages ([#11](https://github.com/TropixInc/pixway-ui-sdk/issues/11)) ([d1f9b0f](https://github.com/TropixInc/pixway-ui-sdk/commit/d1f9b0f96c052fb1a46104a41c0dc8b807de7de5))

### [0.1.1-alpha.17](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.16...v0.1.1-alpha.17) (2022-09-08)

### [0.1.1-alpha.16](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.15...v0.1.1-alpha.16) (2022-09-08)

### [0.1.1-alpha.15](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.14...v0.1.1-alpha.15) (2022-09-06)

### [0.1.1-alpha.14](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.13...v0.1.1-alpha.14) (2022-09-05)

### [0.1.1-alpha.13](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.12...v0.1.1-alpha.13) (2022-09-05)

### [0.1.1-alpha.12](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.11...v0.1.1-alpha.12) (2022-09-05)

### [0.1.1-alpha.11](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.10...v0.1.1-alpha.11) (2022-09-05)

### [0.1.1-alpha.10](https://github.com/TropixInc/w3block-ui-sdk/compare/v0.1.1-alpha.9...v0.1.1-alpha.10) (2022-09-05)

### [0.1.1-alpha.9](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.8...v0.1.1-alpha.9) (2022-09-05)

### Features

- **pe-37:** create connect wallet page ([#10](https://github.com/TropixInc/pixway-ui-sdk/issues/10)) ([9972cd9](https://github.com/TropixInc/pixway-ui-sdk/commit/9972cd98406add57988bd2f63fd774e80fdcd1e5))

### [0.1.1-alpha.8](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.7...v0.1.1-alpha.8) (2022-08-23)

### Features

- **pe-36:** change password page ([#8](https://github.com/TropixInc/pixway-ui-sdk/issues/8)) ([d14b9c1](https://github.com/TropixInc/pixway-ui-sdk/commit/d14b9c1b590b2a1a37c6be2c4e1f6c411074462d))

### [0.1.1-alpha.7](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.6...v0.1.1-alpha.7) (2022-08-18)

### [0.1.1-alpha.6](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.4...v0.1.1-alpha.6) (2022-08-12)

### [0.1.1-alpha.5](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.4...v0.1.1-alpha.5) (2022-08-12)

### [0.1.1-alpha.4](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.3...v0.1.1-alpha.4) (2022-08-11)

### [0.1.1-alpha.3](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.2...v0.1.1-alpha.3) (2022-08-11)

### [0.1.1-alpha.2](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.1...v0.1.1-alpha.2) (2022-08-11)

### [0.1.1-alpha.1](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.1-alpha.0...v0.1.1-alpha.1) (2022-08-10)

### [0.1.1-alpha.0](https://github.com/TropixInc/pixway-ui-sdk/compare/v0.1.0...v0.1.1-alpha.0) (2022-08-10)

## 0.1.0 (2022-08-10)

### Features

- **pe-35:** create sign in page ([#2](https://github.com/TropixInc/pixway-ui-sdk/issues/2)) ([f60e74d](https://github.com/TropixInc/pixway-ui-sdk/commit/f60e74d458174bbcd527d557d6560da73f415968))

### 0.1.1-alpha.0 (2022-08-10)

### Features

- **pe-35:** create sign in page ([#2](https://github.com/TropixInc/pixway-ui-sdk/issues/2)) ([f60e74d](https://github.com/TropixInc/pixway-ui-sdk/commit/f60e74d458174bbcd527d557d6560da73f415968))

### 0.1.1-alpha.0 (2022-08-10)

### Features

- **pe-35:** create sign in page ([#2](https://github.com/TropixInc/pixway-ui-sdk/issues/2)) ([f60e74d](https://github.com/TropixInc/pixway-ui-sdk/commit/f60e74d458174bbcd527d557d6560da73f415968))
