--- 
title: crypto_keys_protected_resources_summary
hide_title: false
hide_table_of_contents: false
keywords:
  - crypto_keys_protected_resources_summary
  - kmsinventory
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the crypto_keys_protected_resources_summary resource in the google kmsinventory service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>crypto_keys_protected_resources_summary</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="crypto_keys_protected_resources_summary" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.kmsinventory.crypto_keys_protected_resources_summary" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_protected_resources_summary"
    values={[
        { label: 'get_protected_resources_summary', value: 'get_protected_resources_summary' }
    ]}
>
<TabItem value="get_protected_resources_summary">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The full name of the ProtectedResourcesSummary resource. Example: projects/test-project/locations/us/keyRings/test-keyring/cryptoKeys/test-key/protectedResourcesSummary</td>
</tr>
<tr>
    <td><CopyableCode code="cloudProducts" /></td>
    <td><code>object</code></td>
    <td>The number of resources protected by the key grouped by Cloud product.</td>
</tr>
<tr>
    <td><CopyableCode code="locations" /></td>
    <td><code>object</code></td>
    <td>The number of resources protected by the key grouped by region.</td>
</tr>
<tr>
    <td><CopyableCode code="projectCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>The number of distinct Cloud projects in the same Cloud organization as the key that have resources protected by the key.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceCount" /></td>
    <td><code>string (int64)</code></td>
    <td>The total number of protected resources in the same Cloud organization as the key.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceTypes" /></td>
    <td><code>object</code></td>
    <td>The number of resources protected by the key grouped by resource type.</td>
</tr>
<tr>
    <td><CopyableCode code="warnings" /></td>
    <td><code>array</code></td>
    <td>Warning messages for the state of response ProtectedResourcesSummary For example, if the organization service account is not configured, INSUFFICIENT_PERMISSIONS_PARTIAL_DATA warning will be returned.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get_protected_resources_summary"><CopyableCode code="get_protected_resources_summary" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-key_rings_id"><code>key_rings_id</code></a>, <a href="#parameter-crypto_keys_id"><code>crypto_keys_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-fallback_scope"><code>fallback_scope</code></a></td>
    <td>Returns aggregate information about the resources protected by the given Cloud KMS CryptoKey. By default, summary of resources within the same Cloud organization as the key will be returned, which requires the KMS organization service account to be configured(refer https://docs.cloud.google.com/kms/docs/view-key-usage#required-roles). If the KMS organization service account is not configured or key's project is not part of an organization, set fallback_scope to `FALLBACK_SCOPE_PROJECT` to retrieve a summary of protected resources within the key's project.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-crypto_keys_id">
    <td><CopyableCode code="crypto_keys_id" /></td>
    <td><code>string</code></td>
    <td> (wire: cryptoKeysId)</td>
</tr>
<tr id="parameter-key_rings_id">
    <td><CopyableCode code="key_rings_id" /></td>
    <td><code>string</code></td>
    <td> (wire: keyRingsId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-fallback_scope">
    <td><CopyableCode code="fallback_scope" /></td>
    <td><code>string</code></td>
    <td> (wire: fallbackScope)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_protected_resources_summary"
    values={[
        { label: 'get_protected_resources_summary', value: 'get_protected_resources_summary' }
    ]}
>
<TabItem value="get_protected_resources_summary">

Returns aggregate information about the resources protected by the given Cloud KMS CryptoKey. By default, summary of resources within the same Cloud organization as the key will be returned, which requires the KMS organization service account to be configured(refer https://docs.cloud.google.com/kms/docs/view-key-usage#required-roles). If the KMS organization service account is not configured or key's project is not part of an organization, set fallback_scope to `FALLBACK_SCOPE_PROJECT` to retrieve a summary of protected resources within the key's project.

```sql
SELECT
name,
cloudProducts,
locations,
projectCount,
resourceCount,
resourceTypes,
warnings
FROM google.kmsinventory.crypto_keys_protected_resources_summary
WHERE locations_id = '{{ locations_id }}' -- required
AND key_rings_id = '{{ key_rings_id }}' -- required
AND crypto_keys_id = '{{ crypto_keys_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND fallback_scope = '{{ fallback_scope }}'
;
```
</TabItem>
</Tabs>
