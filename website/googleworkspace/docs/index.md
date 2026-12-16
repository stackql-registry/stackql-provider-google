---
title: googleworkspace
hide_title: false
hide_table_of_contents: false
keywords:
  - google
  - google workspace
  - stackql
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage Google Workspace resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
id: 'provider-intro'
softwareApplication: true

---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';

Google Workspace services.

:::info[Provider Summary] 

total services: __5__  
total resources: __57__  
source project: __[stackql-provider-google](https://github.com/stackql-registry/stackql-provider-google)__  

:::

See also:   
[[` SHOW `]](https://stackql.io/docs/language-spec/show) [[` DESCRIBE `]](https://stackql.io/docs/language-spec/describe)  [[` REGISTRY `]](https://stackql.io/docs/language-spec/registry)
* * * 

## Installation

To pull the latest version of the `googleworkspace` provider, run the following command:  

```bash
REGISTRY PULL googleworkspace;
```
> To view previous provider versions or to pull a specific provider version, see [here](https://stackql.io/docs/language-spec/registry).  

## Authentication


The following authentication methods are supported:
- <CopyableCode code="service_account" /> (using a Google Cloud service account)

> for more information on creating service accounts and key files, see .

### Setup instructions

To authorize a Google Cloud service account for use in the Admin SDK, follow the instructions provided here:  

<details>

<summary>1. Create a Service Account (from the Google Cloud Console)</summary>

- Create a Google Cloud service account (see [Service accounts overview](https://cloud.google.com/iam/docs/service-account-overview)).
- Download the JSON key file for the service account (see [Service account keys](https://cloud.google.com/iam/docs/service-account-creds#key-types)).
- From the Google Cloud Console, locate and select the service account created, go to __"Details" > "Advanced settings" > "Domain-wide delegation"__. 
- Copy the __"Client ID"__ of the service account to the clipboard.
- Click the __"VIEW GOOGLE WORKSPACE ADMIN CONSOLE"__ link. This will open the Google Workspace Admin Console in a new tab.

</details>

<details>

<summary>2. Enable the Admin SDK API for your project (from the Google Cloud Console)</summary>

- From the Google Cloud Console, in the same project that you created the Service Account in step 1, go to __"APIs & Services" > "Library"__.
- Search for __"Admin SDK API"__ and click on it.
- Click __"Enable"__.

</details>

<details>

<summary>3. Delegate Domain-Wide Authority to your Service Account (from the Google Workspace Admin Console)</summary>

- From the Google Workspace Admin Console, go to __"Security" > "Access and data control" > "API Controls" > "Domain-wide delegation" > "MANAGE DOMAIN-WIDE DELEGATION"__.
- Click __"Add new"__ and paste the __"Client ID"__ of the service account copied to the clipboard in step 1.
- In the __"OAuth scopes"__ field, enter the following scopes: __`https://www.googleapis.com/auth/cloud-platform`__ and __`https://www.googleapis.com/auth/admin.directory.user.readonly`__.
- Click __"Authorise"__.

</details>

<details>

<summary>4. Assign the Admin role to your Service Account (from the Google Workspace Admin Console)</summary>

- From the Google Workspace Admin Console, go to __"Account" > "Admin roles" > "User Management" > "Admins" > "Assign service accounts"__.
- Add the email to the service account created in step 1 and click __"Assign Role"__.  For more information, see [Assigning a role to a service account](https://developers.google.com/workspace/guides/create-credentials#assign_a_role_to_a_service_account).

</details>

### Service Account Environment Variable (default)

The following system environment variable is used by default:  

- <CopyableCode code="GOOGLE_CREDENTIALS" /> - contents of the <code>google</code> service account key json file

This variable is sourced at runtime (from the local machine using `export GOOGLE_CREDENTIALS=$(cat creds/my-sa-key.json)` for example or as a CI variable/secret).

<details>

<summary>Specifying the service account key file location directly</summary>

You can specify the path to the service account key file without using the default environment variable by using the `--auth` flag of the `stackql` program.  For example:  

```bash
AUTH='{ "google": { "type": "service_account",  "credentialsfilepath": "creds/sa-key.json" }}'
stackql shell --auth="${AUTH}"
```

or using PowerShell:  

```powershell
$Auth = "{ 'google': { 'type': 'service_account',  'credentialsfilepath': 'creds/sa-key.json' }}"
stackql.exe shell --auth=$Auth
```

</details>

## Example Queries

Try the following queries using `stackql shell`, or run them from a script or CI pipeline with `stackql exec`.

### Find files in Drive

Drive queries are filtered server-side with the `q` parameter, using [Drive query syntax](https://developers.google.com/drive/api/guides/search-files):

```sql
SELECT
  id,
  name,
  mimeType,
  modifiedTime
FROM googleworkspace.drivev3.files
WHERE q = "modifiedTime > '2026-01-01T00:00:00' and trashed = false";
```

Folders only:

```sql
SELECT id, name, createdTime
FROM googleworkspace.drivev3.files
WHERE q = "mimeType = 'application/vnd.google-apps.folder'";
```

### Shared drives

```sql
SELECT id, name, createdTime
FROM googleworkspace.drivev3.drives;
```

### Storage quota

How much Drive storage is in use for the authenticated user:

```sql
SELECT
  json_extract(storageQuota, '$.limit') AS quota_bytes,
  json_extract(storageQuota, '$.usage') AS used_bytes,
  json_extract(user, '$.emailAddress') AS user_email
FROM googleworkspace.drivev3.about;
```

### File permissions

Who has access to a file:

```sql
SELECT
  id,
  type,
  role,
  emailAddress
FROM googleworkspace.drivev3.permissions
WHERE fileId = 'your-file-id';
```


## Services
<div class="row">
<div class="providerDocColumn">
<a href="/services/driveactivityv2/">driveactivityv2</a><br />
<a href="/services/drivelabelsv2/">drivelabelsv2</a><br />
<a href="/services/drivelabelsv2beta/">drivelabelsv2beta</a><br />
</div>
<div class="providerDocColumn">
<a href="/services/drivev2/">drivev2</a><br />
<a href="/services/drivev3/">drivev3</a><br />
</div>
</div>
