--- 
title: certificate_authorities
hide_title: false
hide_table_of_contents: false
keywords:
  - certificate_authorities
  - privateca
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: Query, deploy and manage google resources using SQL
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>certificate_authorities</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="certificate_authorities" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.privateca.certificate_authorities" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="fetch"
    values={[
        { label: 'fetch', value: 'fetch' },
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="fetch">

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
    <td><CopyableCode code="pemCsr" /></td>
    <td><code>string</code></td>
    <td>Output only. The PEM-encoded signed certificate signing request (CSR).</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="get">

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
    <td>Identifier. The resource name for this CertificateAuthority in the format `projects/*/locations/*/caPools/*/certificateAuthorities/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="accessUrls" /></td>
    <td><code>object</code></td>
    <td>Output only. URLs for accessing content published by this CA, such as the CA certificate and CRLs. (id: AccessUrls)</td>
</tr>
<tr>
    <td><CopyableCode code="caCertificateDescriptions" /></td>
    <td><code>array</code></td>
    <td>Output only. A structured description of this CertificateAuthority's CA certificate and its issuers. Ordered as self-to-root.</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. The config used to create a self-signed X.509 certificate or CSR. (id: CertificateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority was soft deleted, if it is in the DELETED state.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority will be permanently purged, if it is in the DELETED state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsBucket" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of a Cloud Storage bucket where this CertificateAuthority will publish content, such as the CA certificate and CRLs. This must be a bucket name, without any prefixes (such as `gs://`) or suffixes (such as `.googleapis.com`). For example, to use a bucket named `my-bucket`, you would simply specify `my-bucket`. If not specified, a managed bucket will be created.</td>
</tr>
<tr>
    <td><CopyableCode code="keySpec" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Used when issuing certificates for this CertificateAuthority. If this CertificateAuthority is a self-signed CertificateAuthority, this key is also used to sign the self-signed CA certificate. Otherwise, it is used to sign a CSR. (id: KeyVersionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="lifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Required. Immutable. The desired lifetime of the CA certificate. Used to create the "not_before_time" and "not_after_time" fields inside an X.509 certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCaCertificates" /></td>
    <td><code>array</code></td>
    <td>Output only. This CertificateAuthority's certificate chain, including the current CertificateAuthority's certificate. Ordered such that the root issuer is the final element (consistent with RFC 5246). For a self-signed CA, this will only list the current CertificateAuthority's certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The State for this CertificateAuthority. (STATE_UNSPECIFIED, ENABLED, DISABLED, STAGED, AWAITING_USER_ACTIVATION, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="subordinateConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If this is a subordinate CertificateAuthority, this field will be set with the subordinate configuration, which describes its issuers. This may be updated, but this CertificateAuthority must continue to validate. (id: SubordinateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="tier" /></td>
    <td><code>string</code></td>
    <td>Output only. The CaPool.Tier of the CaPool that includes this CertificateAuthority. (TIER_UNSPECIFIED, ENTERPRISE, DEVOPS)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The Type of this CertificateAuthority. (TYPE_UNSPECIFIED, SELF_SIGNED, SUBORDINATE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="userDefinedAccessUrls" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined URLs for CA certificate and CRLs. The service does not publish content to these URLs. It is up to the user to mirror content to these URLs. (id: UserDefinedAccessUrls)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td>Identifier. The resource name for this CertificateAuthority in the format `projects/*/locations/*/caPools/*/certificateAuthorities/*`.</td>
</tr>
<tr>
    <td><CopyableCode code="accessUrls" /></td>
    <td><code>object</code></td>
    <td>Output only. URLs for accessing content published by this CA, such as the CA certificate and CRLs. (id: AccessUrls)</td>
</tr>
<tr>
    <td><CopyableCode code="caCertificateDescriptions" /></td>
    <td><code>array</code></td>
    <td>Output only. A structured description of this CertificateAuthority's CA certificate and its issuers. Ordered as self-to-root.</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. The config used to create a self-signed X.509 certificate or CSR. (id: CertificateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority was created.</td>
</tr>
<tr>
    <td><CopyableCode code="deleteTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority was soft deleted, if it is in the DELETED state.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority will be permanently purged, if it is in the DELETED state.</td>
</tr>
<tr>
    <td><CopyableCode code="gcsBucket" /></td>
    <td><code>string</code></td>
    <td>Immutable. The name of a Cloud Storage bucket where this CertificateAuthority will publish content, such as the CA certificate and CRLs. This must be a bucket name, without any prefixes (such as `gs://`) or suffixes (such as `.googleapis.com`). For example, to use a bucket named `my-bucket`, you would simply specify `my-bucket`. If not specified, a managed bucket will be created.</td>
</tr>
<tr>
    <td><CopyableCode code="keySpec" /></td>
    <td><code>object</code></td>
    <td>Required. Immutable. Used when issuing certificates for this CertificateAuthority. If this CertificateAuthority is a self-signed CertificateAuthority, this key is also used to sign the self-signed CA certificate. Otherwise, it is used to sign a CSR. (id: KeyVersionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Optional. Labels with user-defined metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="lifetime" /></td>
    <td><code>string (google-duration)</code></td>
    <td>Required. Immutable. The desired lifetime of the CA certificate. Used to create the "not_before_time" and "not_after_time" fields inside an X.509 certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="pemCaCertificates" /></td>
    <td><code>array</code></td>
    <td>Output only. This CertificateAuthority's certificate chain, including the current CertificateAuthority's certificate. Ordered such that the root issuer is the final element (consistent with RFC 5246). For a self-signed CA, this will only list the current CertificateAuthority's certificate.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The State for this CertificateAuthority. (STATE_UNSPECIFIED, ENABLED, DISABLED, STAGED, AWAITING_USER_ACTIVATION, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="subordinateConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If this is a subordinate CertificateAuthority, this field will be set with the subordinate configuration, which describes its issuers. This may be updated, but this CertificateAuthority must continue to validate. (id: SubordinateConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="tier" /></td>
    <td><code>string</code></td>
    <td>Output only. The CaPool.Tier of the CaPool that includes this CertificateAuthority. (TIER_UNSPECIFIED, ENTERPRISE, DEVOPS)</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Required. Immutable. The Type of this CertificateAuthority. (TYPE_UNSPECIFIED, SELF_SIGNED, SUBORDINATE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time at which this CertificateAuthority was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="userDefinedAccessUrls" /></td>
    <td><code>object</code></td>
    <td>Optional. User-defined URLs for CA certificate and CRLs. The service does not publish content to these URLs. It is up to the user to mirror content to these URLs. (id: UserDefinedAccessUrls)</td>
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
    <td><a href="#fetch"><CopyableCode code="fetch" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-certificate_authorities_id"><code>certificate_authorities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Fetch a certificate signing request (CSR) from a CertificateAuthority that is in state AWAITING_USER_ACTIVATION and is of type SUBORDINATE. The CSR must then be signed by the desired parent Certificate Authority, which could be another CertificateAuthority resource, or could be an on-prem certificate authority. See also ActivateCertificateAuthority.</td>
</tr>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-certificate_authorities_id"><code>certificate_authorities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Returns a CertificateAuthority.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists CertificateAuthorities.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-certificate_authority_id"><code>certificate_authority_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a></td>
    <td>Create a new CertificateAuthority in a given Project and Location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-certificate_authorities_id"><code>certificate_authorities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Update a CertificateAuthority.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-ca_pools_id"><code>ca_pools_id</code></a>, <a href="#parameter-certificate_authorities_id"><code>certificate_authorities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-ignore_active_certificates"><code>ignore_active_certificates</code></a>, <a href="#parameter-ignore_dependent_resources"><code>ignore_dependent_resources</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-skip_grace_period"><code>skip_grace_period</code></a></td>
    <td>Delete a CertificateAuthority.</td>
</tr>
<tr>
    <td><a href="#activate"><CopyableCode code="activate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-caPoolsId"><code>caPoolsId</code></a>, <a href="#parameter-certificateAuthoritiesId"><code>certificateAuthoritiesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Activate a CertificateAuthority that is in state AWAITING_USER_ACTIVATION and is of type SUBORDINATE. After the parent Certificate Authority signs a certificate signing request from FetchCertificateAuthorityCsr, this method can complete the activation process.</td>
</tr>
<tr>
    <td><a href="#disable"><CopyableCode code="disable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-caPoolsId"><code>caPoolsId</code></a>, <a href="#parameter-certificateAuthoritiesId"><code>certificateAuthoritiesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Disable a CertificateAuthority.</td>
</tr>
<tr>
    <td><a href="#enable"><CopyableCode code="enable" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-caPoolsId"><code>caPoolsId</code></a>, <a href="#parameter-certificateAuthoritiesId"><code>certificateAuthoritiesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Enable a CertificateAuthority.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-caPoolsId"><code>caPoolsId</code></a>, <a href="#parameter-certificateAuthoritiesId"><code>certificateAuthoritiesId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Undelete a CertificateAuthority that has been deleted.</td>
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
<tr id="parameter-caPoolsId">
    <td><CopyableCode code="caPoolsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ca_pools_id">
    <td><CopyableCode code="ca_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: caPoolsId)</td>
</tr>
<tr id="parameter-certificateAuthoritiesId">
    <td><CopyableCode code="certificateAuthoritiesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-certificate_authorities_id">
    <td><CopyableCode code="certificate_authorities_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateAuthoritiesId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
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
<tr id="parameter-certificate_authority_id">
    <td><CopyableCode code="certificate_authority_id" /></td>
    <td><code>string</code></td>
    <td> (wire: certificateAuthorityId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ignore_active_certificates">
    <td><CopyableCode code="ignore_active_certificates" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreActiveCertificates)</td>
</tr>
<tr id="parameter-ignore_dependent_resources">
    <td><CopyableCode code="ignore_dependent_resources" /></td>
    <td><code>boolean</code></td>
    <td> (wire: ignoreDependentResources)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-skip_grace_period">
    <td><CopyableCode code="skip_grace_period" /></td>
    <td><code>boolean</code></td>
    <td> (wire: skipGracePeriod)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="fetch"
    values={[
        { label: 'fetch', value: 'fetch' },
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="fetch">

Fetch a certificate signing request (CSR) from a CertificateAuthority that is in state AWAITING_USER_ACTIVATION and is of type SUBORDINATE. The CSR must then be signed by the desired parent Certificate Authority, which could be another CertificateAuthority resource, or could be an on-prem certificate authority. See also ActivateCertificateAuthority.

```sql
SELECT
pemCsr
FROM google.privateca.certificate_authorities
WHERE locations_id = '{{ locations_id }}' -- required
AND ca_pools_id = '{{ ca_pools_id }}' -- required
AND certificate_authorities_id = '{{ certificate_authorities_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="get">

Returns a CertificateAuthority.

```sql
SELECT
name,
accessUrls,
caCertificateDescriptions,
config,
createTime,
deleteTime,
expireTime,
gcsBucket,
keySpec,
labels,
lifetime,
pemCaCertificates,
satisfiesPzi,
satisfiesPzs,
state,
subordinateConfig,
tier,
type,
updateTime,
userDefinedAccessUrls
FROM google.privateca.certificate_authorities
WHERE locations_id = '{{ locations_id }}' -- required
AND ca_pools_id = '{{ ca_pools_id }}' -- required
AND certificate_authorities_id = '{{ certificate_authorities_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists CertificateAuthorities.

```sql
SELECT
name,
accessUrls,
caCertificateDescriptions,
config,
createTime,
deleteTime,
expireTime,
gcsBucket,
keySpec,
labels,
lifetime,
pemCaCertificates,
satisfiesPzi,
satisfiesPzs,
state,
subordinateConfig,
tier,
type,
updateTime,
userDefinedAccessUrls
FROM google.privateca.certificate_authorities
WHERE locations_id = '{{ locations_id }}' -- required
AND ca_pools_id = '{{ ca_pools_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a new CertificateAuthority in a given Project and Location.

```sql
INSERT INTO google.privateca.certificate_authorities (
data__config,
data__gcsBucket,
data__keySpec,
data__labels,
data__lifetime,
data__name,
data__subordinateConfig,
data__type,
data__userDefinedAccessUrls,
locations_id,
ca_pools_id,
projectsId,
certificate_authority_id,
request_id
)
SELECT 
'{{ config }}',
'{{ gcsBucket }}',
'{{ keySpec }}',
'{{ labels }}',
'{{ lifetime }}',
'{{ name }}',
'{{ subordinateConfig }}',
'{{ type }}',
'{{ userDefinedAccessUrls }}',
'{{ locations_id }}',
'{{ ca_pools_id }}',
'{{ projectsId }}',
'{{ certificate_authority_id }}',
'{{ request_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: certificate_authorities
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the certificate_authorities resource.
    - name: ca_pools_id
      value: "{{ ca_pools_id }}"
      description: Required parameter for the certificate_authorities resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the certificate_authorities resource.
    - name: config
      description: |
        Required. Immutable. The config used to create a self-signed X.509 certificate or CSR.
      value:
        publicKey:
          format: "{{ format }}"
          key: "{{ key }}"
        subjectConfig:
          subject:
            commonName: "{{ commonName }}"
            countryCode: "{{ countryCode }}"
            locality: "{{ locality }}"
            organization: "{{ organization }}"
            organizationalUnit: "{{ organizationalUnit }}"
            postalCode: "{{ postalCode }}"
            province: "{{ province }}"
            rdnSequence:
              - attributes: "{{ attributes }}"
            streetAddress: "{{ streetAddress }}"
          subjectAltName:
            customSans:
              - critical: {{ critical }}
                objectId:
                  objectIdPath: "{{ objectIdPath }}"
                value: "{{ value }}"
            dnsNames:
              - "{{ dnsNames }}"
            emailAddresses:
              - "{{ emailAddresses }}"
            ipAddresses:
              - "{{ ipAddresses }}"
            uris:
              - "{{ uris }}"
        subjectKeyId:
          keyId: "{{ keyId }}"
        x509Config:
          additionalExtensions:
            - critical: {{ critical }}
              objectId:
                objectIdPath:
                  - {{ objectIdPath }}
              value: "{{ value }}"
          aiaOcspServers:
            - "{{ aiaOcspServers }}"
          caOptions:
            isCa: {{ isCa }}
            maxIssuerPathLength: {{ maxIssuerPathLength }}
          keyUsage:
            baseKeyUsage:
              certSign: {{ certSign }}
              contentCommitment: {{ contentCommitment }}
              crlSign: {{ crlSign }}
              dataEncipherment: {{ dataEncipherment }}
              decipherOnly: {{ decipherOnly }}
              digitalSignature: {{ digitalSignature }}
              encipherOnly: {{ encipherOnly }}
              keyAgreement: {{ keyAgreement }}
              keyEncipherment: {{ keyEncipherment }}
            extendedKeyUsage:
              clientAuth: {{ clientAuth }}
              codeSigning: {{ codeSigning }}
              emailProtection: {{ emailProtection }}
              ocspSigning: {{ ocspSigning }}
              serverAuth: {{ serverAuth }}
              timeStamping: {{ timeStamping }}
            unknownExtendedKeyUsages:
              - objectIdPath: "{{ objectIdPath }}"
          nameConstraints:
            critical: {{ critical }}
            excludedDnsNames:
              - "{{ excludedDnsNames }}"
            excludedEmailAddresses:
              - "{{ excludedEmailAddresses }}"
            excludedIpRanges:
              - "{{ excludedIpRanges }}"
            excludedUris:
              - "{{ excludedUris }}"
            permittedDnsNames:
              - "{{ permittedDnsNames }}"
            permittedEmailAddresses:
              - "{{ permittedEmailAddresses }}"
            permittedIpRanges:
              - "{{ permittedIpRanges }}"
            permittedUris:
              - "{{ permittedUris }}"
          policyIds:
            - objectIdPath: "{{ objectIdPath }}"
    - name: gcsBucket
      value: "{{ gcsBucket }}"
      description: |
        Immutable. The name of a Cloud Storage bucket where this CertificateAuthority will publish content, such as the CA certificate and CRLs. This must be a bucket name, without any prefixes (such as \`gs://\`) or suffixes (such as \`.googleapis.com\`). For example, to use a bucket named \`my-bucket\`, you would simply specify \`my-bucket\`. If not specified, a managed bucket will be created.
    - name: keySpec
      description: |
        Required. Immutable. Used when issuing certificates for this CertificateAuthority. If this CertificateAuthority is a self-signed CertificateAuthority, this key is also used to sign the self-signed CA certificate. Otherwise, it is used to sign a CSR.
      value:
        algorithm: "{{ algorithm }}"
        cloudKmsKeyVersion: "{{ cloudKmsKeyVersion }}"
    - name: labels
      value: "{{ labels }}"
      description: |
        Optional. Labels with user-defined metadata.
    - name: lifetime
      value: "{{ lifetime }}"
      description: |
        Required. Immutable. The desired lifetime of the CA certificate. Used to create the "not_before_time" and "not_after_time" fields inside an X.509 certificate.
    - name: name
      value: "{{ name }}"
      description: |
        Identifier. The resource name for this CertificateAuthority in the format \`projects/*/locations/*/caPools/*/certificateAuthorities/*\`.
    - name: subordinateConfig
      description: |
        Optional. If this is a subordinate CertificateAuthority, this field will be set with the subordinate configuration, which describes its issuers. This may be updated, but this CertificateAuthority must continue to validate.
      value:
        certificateAuthority: "{{ certificateAuthority }}"
        pemIssuerChain:
          pemCertificates:
            - "{{ pemCertificates }}"
    - name: type
      value: "{{ type }}"
      description: |
        Required. Immutable. The Type of this CertificateAuthority.
      valid_values: ['TYPE_UNSPECIFIED', 'SELF_SIGNED', 'SUBORDINATE']
    - name: userDefinedAccessUrls
      description: |
        Optional. User-defined URLs for CA certificate and CRLs. The service does not publish content to these URLs. It is up to the user to mirror content to these URLs.
      value:
        aiaIssuingCertificateUrls:
          - "{{ aiaIssuingCertificateUrls }}"
        crlAccessUrls:
          - "{{ crlAccessUrls }}"
    - name: certificate_authority_id
      value: "{{ certificate_authority_id }}"
    - name: request_id
      value: "{{ request_id }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Update a CertificateAuthority.

```sql
UPDATE google.privateca.certificate_authorities
SET 
data__config = '{{ config }}',
data__gcsBucket = '{{ gcsBucket }}',
data__keySpec = '{{ keySpec }}',
data__labels = '{{ labels }}',
data__lifetime = '{{ lifetime }}',
data__name = '{{ name }}',
data__subordinateConfig = '{{ subordinateConfig }}',
data__type = '{{ type }}',
data__userDefinedAccessUrls = '{{ userDefinedAccessUrls }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND ca_pools_id = '{{ ca_pools_id }}' --required
AND certificate_authorities_id = '{{ certificate_authorities_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Delete a CertificateAuthority.

```sql
DELETE FROM google.privateca.certificate_authorities
WHERE locations_id = '{{ locations_id }}' --required
AND ca_pools_id = '{{ ca_pools_id }}' --required
AND certificate_authorities_id = '{{ certificate_authorities_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND ignore_active_certificates = '{{ ignore_active_certificates }}'
AND ignore_dependent_resources = '{{ ignore_dependent_resources }}'
AND request_id = '{{ request_id }}'
AND skip_grace_period = '{{ skip_grace_period }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="activate"
    values={[
        { label: 'activate', value: 'activate' },
        { label: 'disable', value: 'disable' },
        { label: 'enable', value: 'enable' },
        { label: 'undelete', value: 'undelete' }
    ]}
>
<TabItem value="activate">

Activate a CertificateAuthority that is in state AWAITING_USER_ACTIVATION and is of type SUBORDINATE. After the parent Certificate Authority signs a certificate signing request from FetchCertificateAuthorityCsr, this method can complete the activation process.

```sql
EXEC google.privateca.certificate_authorities.activate 
@locationsId='{{ locationsId }}' --required, 
@caPoolsId='{{ caPoolsId }}' --required, 
@certificateAuthoritiesId='{{ certificateAuthoritiesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"pemCaCertificate": "{{ pemCaCertificate }}", 
"requestId": "{{ requestId }}", 
"subordinateConfig": "{{ subordinateConfig }}"
}'
;
```
</TabItem>
<TabItem value="disable">

Disable a CertificateAuthority.

```sql
EXEC google.privateca.certificate_authorities.disable 
@locationsId='{{ locationsId }}' --required, 
@caPoolsId='{{ caPoolsId }}' --required, 
@certificateAuthoritiesId='{{ certificateAuthoritiesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"ignoreDependentResources": {{ ignoreDependentResources }}, 
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="enable">

Enable a CertificateAuthority.

```sql
EXEC google.privateca.certificate_authorities.enable 
@locationsId='{{ locationsId }}' --required, 
@caPoolsId='{{ caPoolsId }}' --required, 
@certificateAuthoritiesId='{{ certificateAuthoritiesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
<TabItem value="undelete">

Undelete a CertificateAuthority that has been deleted.

```sql
EXEC google.privateca.certificate_authorities.undelete 
@locationsId='{{ locationsId }}' --required, 
@caPoolsId='{{ caPoolsId }}' --required, 
@certificateAuthoritiesId='{{ certificateAuthoritiesId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"requestId": "{{ requestId }}"
}'
;
```
</TabItem>
</Tabs>
