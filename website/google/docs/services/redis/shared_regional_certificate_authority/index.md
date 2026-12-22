--- 
title: shared_regional_certificate_authority
hide_title: false
hide_table_of_contents: false
keywords:
  - shared_regional_certificate_authority
  - redis
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the shared_regional_certificate_authority resource in the google redis service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>shared_regional_certificate_authority</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="shared_regional_certificate_authority" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.redis.shared_regional_certificate_authority" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_shared_regional_certificate_authority"
    values={[
        { label: 'get_shared_regional_certificate_authority', value: 'get_shared_regional_certificate_authority' }
    ]}
>
<TabItem value="get_shared_regional_certificate_authority">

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
    <td>Identifier. Unique name of the resource in this scope including project and location using the form: `projects/&#123;project&#125;/locations/&#123;location&#125;/sharedRegionalCertificateAuthority`</td>
</tr>
<tr>
    <td><CopyableCode code="managedServerCa" /></td>
    <td><code>object</code></td>
    <td>CA certificate chains for redis managed server authentication. (id: RegionalManagedCertificateAuthority)</td>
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
    <td><a href="#get_shared_regional_certificate_authority"><CopyableCode code="get_shared_regional_certificate_authority" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets the details of regional certificate authority information for Redis cluster.</td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_shared_regional_certificate_authority"
    values={[
        { label: 'get_shared_regional_certificate_authority', value: 'get_shared_regional_certificate_authority' }
    ]}
>
<TabItem value="get_shared_regional_certificate_authority">

Gets the details of regional certificate authority information for Redis cluster.

```sql
SELECT
name,
managedServerCa
FROM google.redis.shared_regional_certificate_authority
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
</Tabs>
